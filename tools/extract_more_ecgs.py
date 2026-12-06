#!/usr/bin/env python3
"""Cut more real ECGs out of three open PhysioNet databases.

Usage:
  pip install wfdb numpy scipy
  python3 tools/extract_more_ecgs.py PTBXL_DIR VFDB_DIR CUDB_DIR

Writes js/real-strips-2.js (more 6-second rhythm strips, added to the MIT-BIH
ones in js/real-strips.js) and js/real-12leads.js (real 12-lead ECGs).

Sources, all free to reuse with credit:
  PTB-XL 1.0.3 (Wagner et al., PhysioNet), CC BY 4.0
      https://physionet.org/content/ptb-xl/1.0.3/
  MIT-BIH Malignant Ventricular Ectopy Database (vfdb), ODC Attribution License
      https://physionet.org/content/vfdb/1.0.0/
  CU Ventricular Tachyarrhythmia Database (cudb), ODC Attribution License
      https://physionet.org/content/cudb/1.0.0/

The record lists below were picked by hand. Every PTB-XL record is one whose
report a cardiologist validated, with no baseline drift, noise or electrode
problems flagged, and whose statement codes match the finding. Acute MIs are
the ones PTB-XL marks infarction stage I or II with ST elevation stated in the
report. Each pick was looked at before it went in. The DIR arguments hold the
files as laid out on PhysioNet (the open-access copies on
physionet-open.s3.amazonaws.com work too).
"""
import ast
import csv
import json
import os
import sys

import numpy as np
import wfdb
from scipy.signal import butter, filtfilt, medfilt

OUT_HZ = 180          # rhythm strips, same rate as js/real-strips.js
TW_HZ = 250           # 12-leads
STRIP_S = 6

# ---------- Rhythm strips ----------
# (db, record, channel, start sample) for the 250 Hz arrhythmia databases.
ARREST = {
    'vf': [('vfdb', '422', 0, 383913), ('vfdb', '424', 0, 314874), ('vfdb', '426', 0, 161557),
           ('cudb', 'cu03', 0, 119556), ('cudb', 'cu04', 0, 38953), ('cudb', 'cu05', 0, 91317),
           ('cudb', 'cu06', 0, 46214), ('cudb', 'cu08', 0, 106728), ('cudb', 'cu10', 0, 80753),
           ('cudb', 'cu11', 0, 94422), ('cudb', 'cu12', 0, 75949), ('cudb', 'cu17', 0, 95790)],
    'asystole': [('vfdb', '423', 0, 340182), ('vfdb', '424', 0, 342759), ('vfdb', '427', 1, 383384),
                 ('vfdb', '427', 1, 387134), ('vfdb', '427', 0, 427634), ('vfdb', '427', 0, 453134),
                 ('vfdb', '430', 0, 131278)],
    'idioventricular': [('vfdb', '430', 1, 1628 * 250), ('vfdb', '430', 1, 1634 * 250),
                        ('vfdb', '430', 1, 1958 * 250), ('vfdb', '430', 1, 1964 * 250)],
}
# PTB-XL ecg_id -> lead II strip from 1 s to 7 s. (rhythm id, ecg ids, note)
PTB_STRIPS = [
    ('sinus-brady', [19256, 20393, 18275, 16316, 14287, 11155, 3941, 2216], ''),
    ('sinus-arrhythmia', [4469, 17765, 19294, 18377, 19987, 14263, 9354, 15967], ''),
    ('avb-1', [14650, 3084, 19211, 17937, 2667, 8930, 1713, 12005], ''),
    ('avb-3', [959, 8911, 4838], ''),
    ('avb-2-2', [8048], '3:1 AV block, a high-grade second-degree block (per the cardiologist\'s report)'),
]

# ---------- 12-leads ----------
# Finding id (as in js/twelve.js) -> PTB-XL ecg ids, with a note shown under the tracing.
TWELVE = [
    ('normal', [1585, 5992, 10023], ''),
    ('inferior', [8075, 8611, 12899], 'Report: ST elevation in II, III and aVF with ST depression in I and aVL.'),
    ('anterior', [20139, 11944], 'Report: anterior (anteroseptal) infarct with ST elevation in V1–V4; the second one is subacute, with Q waves and T inversion.'),
    ('anterolateral', [19067, 20617], 'Report: anterior and anterolateral infarct with ST elevation across the chest leads.'),
    ('inferolateral', [827, 947, 15130], 'Report: ST elevation in II, III, aVF and V5–V6, recent inferolateral infarct.'),
    ('inferoposterior', [2993], 'Report: acute inferolateral infarct with true posterior involvement (ST depression in V1–V3).'),
    ('old-inferior', [1035, 627, 4419], 'Report: Q waves in II, III and aVF from an old inferior infarct; no acute ST elevation.'),
    ('ischemia', [259, 12586, 1621], 'Report: ST depression from ischemia, no ST elevation.'),
    ('rbbb', [16808, 16396, 3953], ''),
    ('lbbb', [8332, 6652, 3932], ''),
    ('lah', [6607, 10676, 1874], ''),
    ('lph', [6938, 7419], ''),
    ('bifasc', [5003, 12098, 10339], ''),
    ('bifasc-p', [788], ''),
    ('trifasc', [3455, 17099], ''),
    ('irbbb', [14871, 6063, 15112], ''),
    ('wpw', [10053, 12559, 5303], ''),
    ('long-qt', [9894, 11916, 320], ''),
]
LEADS = ['I', 'II', 'III', 'aVR', 'aVL', 'aVF', 'V1', 'V2', 'V3', 'V4', 'V5', 'V6']


def clean(x, fs):
    # Baseline: 200 ms then 600 ms median filters, then a 40 Hz low-pass, like a monitor's filters.
    x = np.nan_to_num(x)  # a few gaps sit in the margins around some vfdb windows
    b = medfilt(medfilt(x, int(0.2 * fs) | 1), int(0.6 * fs) | 1)
    bb, aa = butter(3, 40 / (fs / 2))
    return filtfilt(bb, aa, x - b)


def resample(x, fs, out_hz, seconds):
    t = np.arange(int(seconds * out_hz)) / out_hz
    return np.interp(t, np.arange(len(x)) / fs, x)


def hms(sec):
    sec = int(sec)
    return '%d:%02d' % (sec // 60, sec % 60)


def ptb_meta(ptb):
    meta = {}
    with open(os.path.join(ptb, 'ptbxl_database.csv'), newline='') as f:
        for r in csv.DictReader(f):
            meta[int(r['ecg_id'])] = r
    return meta


def ptb_leads(ptb, row):
    rec = wfdb.rdrecord(os.path.join(ptb, row['filename_hr']))
    names = [n.upper() for n in rec.sig_name]
    return {L: clean(rec.p_signal[:, names.index(L.upper())], rec.fs) for L in LEADS}, rec.fs


def strips(ptb, vfdb, cudb, meta):
    out = []
    dirs = {'vfdb': vfdb, 'cudb': cudb}
    for rid, picks in ARREST.items():
        for db, rec, ch, w0 in picks:
            r = wfdb.rdrecord(os.path.join(dirs[db], rec), channels=[ch], sampfrom=max(0, w0 - 250), sampto=w0 + 7 * 250)
            x = clean(r.p_signal[:, 0], r.fs)[w0 - max(0, w0 - 250):][:STRIP_S * r.fs]
            out.append({'id': rid, 'src': db, 'rec': rec, 'at': hms(w0 / r.fs), 'note': '', 'also': [],
                        'mv': [int(round(v * 100)) for v in resample(x, r.fs, OUT_HZ, STRIP_S)], 'beats': []})
    for rid, ids, note in PTB_STRIPS:
        for i in ids:
            leads, fs = ptb_leads(ptb, meta[i])
            x = leads['II'][fs:fs * (1 + STRIP_S)]
            out.append({'id': rid, 'src': 'ptbxl', 'rec': str(i), 'at': '', 'note': note, 'also': [],
                        'mv': [int(round(v * 100)) for v in resample(x, fs, OUT_HZ, STRIP_S)], 'beats': []})
    return out


# Each lead is stored as text: the change from one sample to the next (starting from 0), in
# hundredths of a mV. A change from -45 to 45 is one character of ALPHA; anything bigger is
# '!' then two characters (base 91, offset 4000). js/twelve.js decodes it.
ALPHA = ''.join(chr(c) for c in range(35, 127) if chr(c) != '\\')


def encode(vals):
    q = [int(round(v * 100)) for v in vals]
    out, prev = [], 0
    for v in q:
        d, prev = v - prev, v
        if -45 <= d <= 45:
            out.append(ALPHA[d + 45])
        else:
            n = max(0, min(91 * 91 - 1, d + 4000))
            out.append('!' + ALPHA[n // 91] + ALPHA[n % 91])
    return ''.join(out)


def twelves(ptb, meta):
    out = []
    for pid, ids, note in TWELVE:
        for i in ids:
            row = meta[i]
            leads, fs = ptb_leads(ptb, row)
            age = row['age'].split('.')[0]
            out.append({'pid': pid, 'ecg': i, 'age': int(age) if age and int(age) < 90 else None,
                        'sex': 'F' if row['sex'] == '1' else 'M', 'note': note,
                        'leads': {L: encode(resample(leads[L], fs, TW_HZ, 10)) for L in LEADS}})
    return out


def main(ptb, vfdb, cudb):
    meta = ptb_meta(ptb)
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'js')
    s = strips(ptb, vfdb, cudb, meta)
    with open(os.path.join(root, 'real-strips-2.js'), 'w') as f:
        f.write('/* More real ECG strips, added to window.REAL_STRIPS (load after real-strips.js).\n'
                '   src ptbxl: PTB-XL 1.0.3 (Wagner et al., PhysioNet), CC BY 4.0, lead II.\n'
                '   src vfdb: MIT-BIH Malignant Ventricular Ectopy Database (PhysioNet), ODC Attribution License.\n'
                '   src cudb: CU Ventricular Tachyarrhythmia Database (PhysioNet), ODC Attribution License.\n'
                '   Generated by tools/extract_more_ecgs.py. Same format as real-strips.js. */\n')
        f.write('(window.REAL_STRIPS = window.REAL_STRIPS || { hz: %d, strips: [] }).strips.push.apply(window.REAL_STRIPS.strips, %s);\n'
                % (OUT_HZ, json.dumps(s, separators=(',', ':'))))
    t = twelves(ptb, meta)
    with open(os.path.join(root, 'real-12leads.js'), 'w') as f:
        f.write('/* Real 12-lead ECGs from PTB-XL 1.0.3 (Wagner et al., PhysioNet), CC BY 4.0.\n'
                '   Generated by tools/extract_more_ecgs.py. pid = finding id in twelve.js; ecg = PTB-XL ecg_id.\n'
                '   leads: 10 s per lead at hz samples/s, in hundredths of a mV, encoded as text by encode()\n'
                '   in that script (sample-to-sample changes); TWELVE.fromReal decodes them. */\n')
        f.write('window.REAL_12LEADS = %s;\n' % json.dumps({'hz': TW_HZ, 'ecgs': t}, separators=(',', ':')))
    for name in ('real-strips-2.js', 'real-12leads.js'):
        print('%s: %d KB' % (name, os.path.getsize(os.path.join(root, name)) // 1024), file=sys.stderr)


if __name__ == '__main__':
    main(*sys.argv[1:4])
