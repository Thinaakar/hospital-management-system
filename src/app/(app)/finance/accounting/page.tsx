'use client';

import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { ModuleCreateButton } from '@/components/ui/module-create-button';

export default function AccountingPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">General Ledger & Accounting</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Corporate general ledger accounts, asset balance sheet sheets, and depreciation</p>
        </div>
        <ModuleCreateButton preset="journalEntry">
          <Plus size={16} /> Post Entry
        </ModuleCreateButton>
      </motion.div>

      {/* Account chart */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
        className="glass-card p-6">
        <h3 className="section-heading text-base mb-6">Active Account Balances</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { account: 'Operating Checking (Chase)', num: '1010-01', balance: 1450000.00, type: 'Asset' },
            { account: 'Accounts Receivable (A/R)', num: '1200-01', balance: 245800.00, type: 'Asset' },
            { account: 'Accounts Payable (A/P)', num: '2010-01', balance: 85400.00, type: 'Liability' }
          ].map((acc, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-ivory-200/50 bg-ivory-100/30 flex justify-between items-center">
              <div>
                <span className="font-mono text-[9px] font-bold text-ivory-400 bg-ivory-100 px-1.5 py-0.5 rounded">
                  {acc.num}
                </span>
                <h4 className="text-xs font-heading font-bold text-primary mt-2">{acc.account}</h4>
                <p className="text-[10px] text-ivory-500 mt-0.5">{acc.type}</p>
              </div>
              <div className="text-right">
                <p className="text-base font-display font-bold text-primary">${acc.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
