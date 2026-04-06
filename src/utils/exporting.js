export const exportToCSV = (data, filename = 'transactions.csv') => {
  if (!data || !data.length) return;
  
  const headers = ['Date', 'Name', 'Category', 'Type', 'Amount'];
  
  const csvContent = [
    headers.join(','),
    ...data.map(row => {
      // Escape commas in names by wrapping them in quotes
      const name = row.name ? `"${row.name}"` : `""`;
      return `${row.date},${name},${row.category},${row.type},${row.amount}`;
    })
  ].join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToJSON = (data, filename = 'transactions.json') => {
  if (!data || !data.length) return;
  
  const jsonContent = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const link = document.createElement('a');
  
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToPDF = (data, filename = 'transactions.pdf') => {
  if (!data || !data.length) return;
  
  // Dynamic import since we are using vite, guarantees load isolation if needed, or normal import if configured.
  // Standardly generating locally guarantees function isolated context.
  import('jspdf').then(({ default: jsPDF }) => {
    import('jspdf-autotable').then(() => {
      const doc = new jsPDF();
      
      doc.setFontSize(18);
      doc.text('Financial Transactions Report', 14, 22);
      doc.setFontSize(11);
      doc.setTextColor(100);
      doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 30);
      
      const head = [['Date', 'Transaction', 'Category', 'Type', 'Amount (₹)']];
      const body = data.map(item => [
        item.date,
        item.name || item.category, // fallback mapping
        item.category,
        item.type.toUpperCase(),
        item.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })
      ]);
      
      doc.autoTable({
        startY: 36,
        head: head,
        body: body,
        theme: 'striped',
        headStyles: { fillColor: [99, 102, 241] }, // Indigo-500
        styles: { fontSize: 10, cellPadding: 3 },
        columnStyles: {
          4: { halign: 'right' }
        }
      });
      
      doc.save(filename);
    }).catch(err => console.error("Error loading jspdf-autotable", err));
  }).catch(err => console.error("Error loading jspdf", err));
};
