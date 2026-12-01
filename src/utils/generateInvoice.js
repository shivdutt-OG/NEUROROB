import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { logoBase64 } from './logoBase64';
import { poppinsRegular, poppinsBold } from './fonts';

export const generateInvoice = (order) => {
  const doc = new jsPDF();
  
  // Add Poppins font
  doc.addFileToVFS('Poppins-Regular.ttf', poppinsRegular);
  doc.addFileToVFS('Poppins-Bold.ttf', poppinsBold);
  doc.addFont('Poppins-Regular.ttf', 'Poppins', 'normal');
  doc.addFont('Poppins-Bold.ttf', 'Poppins', 'bold');
  
  let items = order.items;
  if (typeof items === 'string') {
    try { items = JSON.parse(items); } catch { items = []; }
  }
  
  let customerInfo = order.shipping_address || order.user_details || {};
  if (typeof customerInfo === 'string') {
    try { customerInfo = JSON.parse(customerInfo); } catch { customerInfo = { address: customerInfo }; }
  }

  const {
    id = 'N/A',
    created_at = new Date().toISOString(),
    total_amount = 0,
    razorpay_payment_id = 'N/A'
  } = order;

  const accentColor = [230, 115, 30]; // Duller Orange
  const blackColor = [26, 26, 26]; // Dark Black

  // Draw Page Border
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.5);
  doc.rect(5, 5, 200, 287, 'S');

  // Draw Header Shapes In-Frame
  // Left Black Shape
  doc.setFillColor(...blackColor);
  doc.triangle(5, 5, 115, 5, 5, 55, 'F');
  doc.triangle(115, 5, 85, 55, 5, 55, 'F'); 

  // Orange diagonal stripe
  doc.setFillColor(...accentColor);
  doc.triangle(120, 5, 130, 5, 90, 55, 'F');
  doc.triangle(130, 5, 100, 55, 90, 55, 'F');

  // Right Black Shape
  doc.setFillColor(...blackColor);
  doc.triangle(135, 5, 205, 5, 105, 55, 'F');
  doc.triangle(205, 5, 205, 55, 105, 55, 'F');

  // Add Logo inside left black shape
  if (logoBase64 && logoBase64.startsWith('data:image')) {
    doc.addImage(logoBase64, 'PNG', 15, 20, 45, 28);
  } else {
    doc.setFontSize(22);
    doc.setFont('Poppins', 'bold');
    doc.setTextColor(255, 255, 255);
    doc.text('NeuroRob', 20, 35);
  }

  // Right Header Text
  doc.setFontSize(28);
  doc.setFont('Poppins', 'bold');
  doc.setTextColor(...accentColor);
  doc.text('INVOICE', 195, 30, { align: 'right' });
  
  doc.setFontSize(8);
  doc.setFont('Poppins', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('Invoice Number:', 160, 40, { align: 'right' });
  doc.text('Order ID:', 160, 45, { align: 'right' });
  doc.text('Invoice Date:', 160, 50, { align: 'right' });
  
  doc.setFont('Poppins', 'normal');
  doc.setTextColor(200, 200, 200);
  doc.text(`#${id.slice(0, 8).toUpperCase()}`, 195, 40, { align: 'right' });
  doc.text(id.slice(0, 16), 195, 45, { align: 'right' });
  doc.text(new Date(created_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }), 195, 50, { align: 'right' });

  // INVOICE TO Section
  doc.setFontSize(9);
  doc.setFont('Poppins', 'bold');
  doc.setTextColor(...accentColor);
  doc.text('INVOICE TO:', 15, 75);
  
  doc.setFontSize(14);
  doc.setTextColor(...blackColor);
  doc.text(customerInfo?.name || 'Valued Customer', 15, 83);
  
  doc.setFontSize(8);
  doc.setFont('Poppins', 'normal');
  doc.setTextColor(80, 80, 80);
  
  let yPos = 89;
  if (customerInfo?.address) {
    const splitAddress = doc.splitTextToSize(customerInfo.address, 70);
    doc.text(splitAddress, 15, yPos);
    yPos += splitAddress.length * 4;
  }
  doc.text(`Phone: ${customerInfo?.phone || 'N/A'}`, 15, yPos);
  doc.text(`Email: ${customerInfo?.email || 'N/A'}`, 15, yPos + 5);

  // Payment Method Section
  doc.setFontSize(9);
  doc.setFont('Poppins', 'bold');
  doc.setTextColor(...accentColor);
  doc.text('Payment Info', 130, 75);
  
  doc.setFontSize(8);
  doc.setTextColor(...blackColor);
  doc.text('Ref ID:', 130, 83);
  doc.text('Gateway:', 130, 88);
  doc.text('Status:', 130, 93);
  
  doc.setFont('Poppins', 'normal');
  doc.setTextColor(80, 80, 80);
  doc.text(razorpay_payment_id !== 'N/A' ? razorpay_payment_id : 'Pending', 155, 83);
  doc.text('Razorpay', 155, 88);
  doc.text(order.status ? order.status.toUpperCase() : 'CONFIRMED', 155, 93);

  // Table
  const tableColumn = ["DATE", "ITEM DESCRIPTION", "PRICE", "QTY.", "TOTAL"];
  const tableRows = [];
  const orderDate = new Date(created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  if (Array.isArray(items)) {
    items.forEach(item => {
      const quantity = item.quantity || item.qty || 1;
      const price = item.price || 0;
      const itemData = [
        orderDate,
        item.name || 'Unknown Item',
        `Rs ${Number(price).toFixed(2)}`,
        quantity.toString(),
        `Rs ${(Number(price) * Number(quantity)).toFixed(2)}`
      ];
      tableRows.push(itemData);
    });
  }

  autoTable(doc, {
    head: [tableColumn],
    body: tableRows,
    startY: 110,
    theme: 'plain',
    styles: {
      font: 'Poppins'
    },
    headStyles: { 
      fillColor: accentColor, 
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8,
      halign: 'center'
    },
    bodyStyles: {
      textColor: [80, 80, 80],
      fontSize: 8,
      halign: 'center'
    },
    alternateRowStyles: {
      fillColor: [249, 249, 249]
    },
    columnStyles: {
      0: { cellWidth: 30, halign: 'center' },
      1: { cellWidth: 70, halign: 'left', fontStyle: 'bold', textColor: [30, 30, 30] },
      2: { cellWidth: 25, halign: 'center', fontStyle: 'bold', textColor: accentColor },
      3: { cellWidth: 20, halign: 'center' },
      4: { cellWidth: 35, halign: 'center', fontStyle: 'bold', textColor: [30, 30, 30] }
    },
    margin: { left: 15, right: 15 }
  });

  // Totals Section
  const finalY = doc.lastAutoTable.finalY || 110;
  
  doc.setFontSize(8);
  doc.setFont('Poppins', 'normal');
  doc.setTextColor(...blackColor);
  
  doc.text('Subtotal:', 155, finalY + 15, { align: 'right' });
  doc.text('Discount:', 155, finalY + 22, { align: 'right' });
  doc.text('Tax (0%):', 155, finalY + 29, { align: 'right' });
  
  doc.setFont('Poppins', 'bold');
  doc.text(`Rs ${Number(total_amount).toFixed(2)}`, 195, finalY + 15, { align: 'right' });
  doc.text('0.00', 195, finalY + 22, { align: 'right' });
  doc.text('0.00', 195, finalY + 29, { align: 'right' });

  // Full Width Total Bar
  doc.setFillColor(...accentColor);
  doc.rect(5, finalY + 35, 200, 10, 'F');
  
  doc.setFontSize(10);
  doc.setFont('Poppins', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('Total:', 15, finalY + 41.5);
  doc.text(`Rs ${Number(total_amount).toFixed(2)}`, 195, finalY + 41.5, { align: 'right' });

  // Footer / Terms & Signature
  doc.setFontSize(10);
  doc.setFont('Poppins', 'bold');
  doc.setTextColor(...blackColor);
  doc.text('Terms & Conditions:', 15, finalY + 60);
  
  doc.setFontSize(7);
  doc.setFont('Poppins', 'normal');
  doc.setTextColor(100, 100, 100);
  doc.text('This is a computer generated invoice and does not require a physical signature.', 15, finalY + 66);
  doc.text('Payment is due within the agreed timeframe.', 15, finalY + 70);
  doc.text('Please contact support@neurorob.com for any billing inquiries.', 15, finalY + 74);

  // Signature
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.5);
  doc.line(140, finalY + 70, 195, finalY + 70);
  doc.setFontSize(8);
  doc.setFont('Poppins', 'bold');
  doc.setTextColor(...blackColor);
  doc.text('Authorised Signature', 167.5, finalY + 75, { align: 'center' });
  
  doc.setFont('Poppins', 'normal');
  doc.text('Account Manager', 167.5, finalY + 79, { align: 'center' });

  // Bottom Decoration
  doc.setFillColor(...accentColor);
  doc.triangle(5, 292, 45, 292, 5, 280, 'F'); 
  
  doc.setFillColor(...blackColor);
  doc.triangle(40, 292, 205, 292, 60, 280, 'F'); 
  doc.triangle(205, 292, 205, 280, 60, 280, 'F'); 

  doc.save(`Invoice_${id.slice(0, 8)}.pdf`);
};
