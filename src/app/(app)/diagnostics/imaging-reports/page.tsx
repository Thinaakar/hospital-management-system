'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ScanLine, Search, Eye, FileText, Download, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ImagingReport {
  id: string;
  patient: string;
  mrn: string;
  type: string;
  scanDate: string;
  doctor: string;
  findings: string;
  impression: string;
}

const mockReports: ImagingReport[] = [
  { id: 'IMG-001', patient: 'Eleanor Whitfield', mrn: 'MRN-10045', type: 'Chest X-Ray PA', scanDate: 'Jun 8, 2026', doctor: 'Dr. Kim Lee', findings: 'The lung fields are clear bilaterally. There is no pleural effusion or pneumothorax. The cardiomediastinal silhouette is normal in size and contour.', impression: 'Normal chest radiograph.' },
  { id: 'IMG-002', patient: 'Marcus Chen', mrn: 'MRN-10046', type: 'Right Knee MRI', scanDate: 'Jun 7, 2026', doctor: 'Dr. Kim Lee', findings: 'Grade II high-grade partial tear of the anterior cruciate ligament (ACL) is noted. Minor joint effusion. Mild bone contusion on the lateral femoral condyle.', impression: 'Partial ACL tear with joint effusion.' }
];

export default function ImagingReportsPage() {
  const [selectedReportId, setSelectedReportId] = useState('IMG-001');
  const selectedReport = mockReports.find(r => r.id === selectedReportId) || mockReports[0];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Imaging Reports</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">DICOM diagnostic scans, radiology reports, and medical imaging logs</p>
        </div>
      </motion.div>

      {/* Main Split Screen */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Reports List */}
        <div className="xl:col-span-1 space-y-4">
          <div className="glass-card p-5 space-y-3">
            <h3 className="section-heading text-sm">Scan Registry</h3>
            <div className="space-y-2">
              {mockReports.map((report) => (
                <button
                  key={report.id}
                  onClick={() => setSelectedReportId(report.id)}
                  className={cn(
                    'w-full text-left p-4 rounded-xl border transition-all duration-300',
                    selectedReportId === report.id
                      ? 'bg-primary border-primary text-white shadow-md'
                      : 'bg-ivory-100/40 border-ivory-200/50 hover:bg-ivory-100 hover:border-gold/30 text-primary'
                  )}
                >
                  <p className="text-[10px] font-mono opacity-80">{report.id}</p>
                  <h4 className="text-xs font-heading font-bold mt-1">{report.type}</h4>
                  <p className="text-[11px] mt-0.5 opacity-70">{report.patient} ({report.scanDate})</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Report Viewer & Image Sandbox */}
        <div className="xl:col-span-2 space-y-6">
          {/* DICOM viewer panel */}
          <div className="bg-[#090D1A] rounded-2xl p-6 border border-white/5 shadow-2xl flex flex-col items-center justify-center min-h-[300px] relative">
            <div className="absolute top-4 left-4 text-white/50 text-[10px] font-mono">
              Patient: {selectedReport.patient} | MRN: {selectedReport.mrn}
            </div>
            <div className="absolute top-4 right-4 text-white/50 text-[10px] font-mono">
              Scan Date: {selectedReport.scanDate}
            </div>

            {/* Simulated X-Ray image card */}
            <div className="w-64 h-64 rounded-xl border border-white/10 bg-gradient-to-b from-[#111827] to-[#1E293B] flex items-center justify-center relative overflow-hidden shadow-inner">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent opacity-50" />
              <ScanLine size={48} className="text-white/20 animate-pulse" />
              <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] font-mono text-white/40 uppercase tracking-widest">DICOM View Sandbox</span>
            </div>
          </div>

          {/* Clinical Findings details */}
          <div className="glass-card p-6 space-y-4">
            <h3 className="section-heading text-base">Radiological Report Summary</h3>
            <div className="space-y-3 text-xs text-primary font-heading leading-relaxed">
              <div>
                <p className="font-bold text-ivory-500 uppercase tracking-wider text-[10px]">Findings</p>
                <p className="mt-1 font-medium">{selectedReport.findings}</p>
              </div>
              <div className="pt-2 border-t border-ivory-100">
                <p className="font-bold text-ivory-500 uppercase tracking-wider text-[10px]">Impression</p>
                <p className="mt-1 font-bold text-gold-600">{selectedReport.impression}</p>
              </div>
              <div className="pt-4 flex justify-between items-center text-[10px] text-ivory-500">
                <span>Radiologist: <strong className="text-primary">{selectedReport.doctor}</strong></span>
                <span className="flex items-center gap-1 text-success font-semibold"><ShieldCheck size={12} /> Signed Digitally</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
