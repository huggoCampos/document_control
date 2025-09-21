document.addEventListener('DOMContentLoaded', () => {
    const partList = document.getElementById('part-list');
    const infoDisplay = document.getElementById('info-display');

    // Dummy data generation
    const partNumbers = Array.from({ length: 15 }, () => `PN-${Math.floor(10000 + Math.random() * 90000)}`);
    
    const partData = partNumbers.reduce((acc, pn) => {
        acc[pn] = {
            hts: `${Math.floor(1000 + Math.random() * 9000)}.${Math.floor(10 + Math.random() * 90)}.${Math.floor(10 + Math.random() * 90)}`,
            documents: [
                'Hydrocarbon Technical Sheet',
                'Chemical Composition Certificate',
                'Application and Usage Description'
            ],
            permit: {
                date: new Date(new Date() - Math.random() * 1e12).toISOString().slice(0, 10),
                totalQuantity: Math.floor(5000 + Math.random() * 5000),
                currentQuantity: Math.floor(1000 + Math.random() * 4000),
                totalCost: parseFloat((50000 + Math.random() * 50000).toFixed(2)),
            }
        };
        // Ensure current quantity is not more than total
        if (acc[pn].permit.currentQuantity > acc[pn].permit.totalQuantity) {
            acc[pn].permit.currentQuantity = acc[pn].permit.totalQuantity;
        }
        return acc;
    }, {});

    // Populate part number list
    partNumbers.forEach(pn => {
        const li = document.createElement('li');
        li.textContent = pn;
        li.dataset.partNumber = pn;
        partList.appendChild(li);
    });

    // Handle click events on the part list
    partList.addEventListener('click', (event) => {
        if (event.target.tagName === 'LI') {
            const selectedPn = event.target.dataset.partNumber;

            // Remove active class from any previously selected item
            const currentActive = partList.querySelector('.active');
            if (currentActive) {
                currentActive.classList.remove('active');
            }
            // Add active class to the clicked item
            event.target.classList.add('active');
            
            displayPartInfo(selectedPn);
        }
    });

    function displayPartInfo(partNumber) {
        const data = partData[partNumber];
        const permit = data.permit;
        const balance = permit.totalCost * (permit.currentQuantity / permit.totalQuantity);

        infoDisplay.classList.remove('placeholder');
        infoDisplay.innerHTML = `
            <div class="info-header">
                <h2>${partNumber}</h2>
                <p><strong>HTS:</strong> ${data.hts}</p>
            </div>

            <div class="attachments">
                <h4>Related Documents</h4>
                ${data.documents.map(doc => `
                    <div class="attachment-item">
                        <span class="material-symbols-outlined attachment-icon">description</span>
                        <div class="attachment-details">
                            <p>${doc}</p>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="permit-info">
                <h4>Permit Details</h4>
                <table class="permit-table">
                    <thead>
                        <tr>
                            <th>Valid until</th>
                            <th>Total Quantity (L)</th>
                            <th>Current Quantity (L)</th>
                            <th>Total Cost (USD)</th>
                            <th>Balance (USD)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>${permit.date}</td>
                            <td>${permit.totalQuantity.toLocaleString()}</td>
                            <td>${permit.currentQuantity.toLocaleString()}</td>
                            <td>$${permit.totalCost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                            <td>$${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <a href="../info/info.html">
                <button class="btn-primary">Start New Permit Process</button>
            </a>
        `;
    }
});