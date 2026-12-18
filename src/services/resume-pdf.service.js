/** Service: renders the on-page resume card to an A4 PDF (html2canvas + jsPDF from CDN). */
(function (App) {
  App.services.resumePdf = {
    generate(card) {
      const phone = card.querySelector('#phoneBlur');
      if (phone) phone.style.filter = 'none';
      return window.html2canvas(card, { scale: 2, useCORS: true, allowTaint: true, backgroundColor: '#F3EEE3' })
        .then((canvas) => {
          const pdf = new window.jspdf.jsPDF('p', 'mm', 'a4');
          const pdfW = pdf.internal.pageSize.getWidth();
          const pdfH = (canvas.height * pdfW) / canvas.width;
          pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, pdfW, pdfH);
          pdf.save('Loveleen_Anand_Resume.pdf');
        })
        .finally(() => { if (phone) phone.style.filter = ''; });
    },
  };
})(window.App);
