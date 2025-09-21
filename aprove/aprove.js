document.addEventListener('DOMContentLoaded', () => {
    const requisitionList = document.getElementById('requisition-list');
    const detailsDisplay = document.getElementById('details-display');

    // --- Generate Dummy Data ---
    const statuses = ['New Requisition', 'Information Resubmitted', 'In Process with SENER'];
    const users = ['John Doe', 'Jane Smith', 'Carlos Sanchez', 'Maria Garcia'];

    const requisitions = Array.from({ length: 8 }, (_, i) => {
        const status = statuses[i % statuses.length];
        const hasResubmission = status === 'Information Resubmitted';
        return {
            id: `REQ-${1001 + i}`,
            partNumber: `PN-${Math.floor(10000 + Math.random() * 90000)}`,
            status: status,
            requester: users[i % users.length],
            creationDate: new Date(new Date() - Math.random() * 30e9).toISOString().slice(0, 10),
            resubmissionDate: hasResubmission ? new Date().toISOString().slice(0, 10) : null,
            formData: {
                justification: `Volume requested for quarterly production forecast based on client orders. Permit duration needed to ensure supply chain stability for project Alpha.`,
                product_desc: `Aceite lubricante sintético para motores de alto rendimiento.`,
                tariff_code: `${Math.floor(1000 + Math.random() * 9000)}.${Math.floor(10 + Math.random() * 90)}.${Math.floor(10 + Math.random() * 90)}`,
                tariff_desc: `High-performance synthetic lubricant oil.`,
                total_volume: Math.floor(10000 + Math.random() * 40000),
                unit_price: (2.50 + Math.random() * 3).toFixed(2),
                import_history: `2023: 120,000L\n2022: 110,000L\n2021: 95,000L`,
                legal_name: `Advanced Lubricants S.A. de C.V.`,
                address: `Parque Industrial GEMA, Bodega 5, Ciudad Juárez, Chihuahua`,
                tax_id: `ALU${Math.floor(100000 + Math.random() * 900000)}H5`,
                nom_applicable: 'yes',
                nom_number: `NOM-117-SCFI-2018`,
                logistics_process: `Product purchased from Houston, TX. Transported via truck to the border at El Paso, TX. Customs clearance handled by J.P. Logistics. Final delivery to our plant in Ciudad Juárez.`,
                destinations: `Primary: Plant in Ciudad Juárez.\nSecondary: Distribution center in Chihuahua City.`
            },
            attachments: [
                'Technical Data Sheet.pdf',
                'Safety Data Sheet (SDS).pdf',
                'Supplier Certificate of Origin.pdf'
            ]
        };
    });

    // --- Populate Requisition List ---
    requisitions.forEach(req => {
        const li = document.createElement('li');
        li.className = 'requisition-item';
        li.dataset.id = req.id;
        
        let statusClass = '';
        if (req.status === 'New Requisition') statusClass = 'new';
        else if (req.status === 'Information Resubmitted') statusClass = 'resubmitted';
        else if (req.status === 'In Process with SENER') statusClass = 'sener';

        li.innerHTML = `
            <h4>${req.partNumber}</h4>
            <span class="status ${statusClass}">${req.status}</span>
        `;
        requisitionList.appendChild(li);
    });

    // --- Handle Clicks on Requisition List ---
    requisitionList.addEventListener('click', (e) => {
        const listItem = e.target.closest('.requisition-item');
        if (!listItem) return;

        // Update active state
        document.querySelectorAll('.requisition-item').forEach(item => item.classList.remove('active'));
        listItem.classList.add('active');

        const reqId = listItem.dataset.id;
        const selectedReq = requisitions.find(r => r.id === reqId);
        displayDetails(selectedReq);
    });

    function displayDetails(req) {
        detailsDisplay.classList.remove('placeholder');
        const data = req.formData;

        detailsDisplay.innerHTML = `
            <div class="detail-section">
                <h3>Requisition Details</h3>
                <div class="info-grid">
                    <div class="info-item"><label>Requester</label><p>${req.requester}</p></div>
                    <div class="info-item"><label>Creation Date</label><p>${req.creationDate}</p></div>
                    ${req.resubmissionDate ? `<div class="info-item"><label>Resubmission Date</label><p>${req.resubmissionDate}</p></div>` : ''}
                </div>
            </div>

            <div class="detail-section">
                <h3>Permit Justification</h3>
                <div class="info-grid">
                    <div class="info-item"><label>Justification</label><p>${data.justification}</p></div>
                    <div class="info-item"><label>Product Description (Spanish)</label><p>${data.product_desc}</p></div>
                    <div class="info-item"><label>Tariff Code</label><p>${data.tariff_code}</p></div>
                    <div class="info-item"><label>Tariff Description</label><p>${data.tariff_desc}</p></div>
                    <div class="info-item"><label>Total Volume Requested (L)</label><p>${data.total_volume.toLocaleString()}</p></div>
                    <div class="info-item"><label>Unit Price (USD)</label><p>$${data.unit_price}</p></div>
                    <div class="info-item"><label>Import History</label><p>${data.import_history}</p></div>
                </div>
            </div>
            
            <div class="detail-section">
                <h3>Manufacturer & Logistics</h3>
                <div class="info-grid">
                     <div class="info-item"><label>Legal Name</label><p>${data.legal_name}</p></div>
                     <div class="info-item"><label>Address</label><p>${data.address}</p></div>
                     <div class="info-item"><label>Tax ID</label><p>${data.tax_id}</p></div>
                     <div class="info-item"><label>NOM Applicable</label><p>${data.nom_applicable}</p></div>
                     <div class="info-item"><label>NOM Number</label><p>${data.nom_number || 'N/A'}</p></div>
                     <div class="info-item"><label>Logistics Process</label><p>${data.logistics_process}</p></div>
                     <div class="info-item"><label>Destinations</label><p>${data.destinations}</p></div>
                </div>
            </div>

            <div class="detail-section">
                <h3>Attached Documents</h3>
                <div class="attachment-list">
                    ${req.attachments.map(doc => `
                        <div class="attachment-item">
                           <span class="material-symbols-outlined attachment-icon">description</span>
                           <span>${doc}</span>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="detail-section">
                <h3>Comments & Actions</h3>
                <textarea id="comments" placeholder="Add comments for the user..."></textarea>
                <div class="action-buttons">
                    <button class="btn btn-return">Return for Corrections</button>
                    <button class="btn btn-complete">Mark as Complete</button>
                </div>
            </div>
        `;

        // Add event listeners for the new buttons
        document.querySelector('.btn-return').addEventListener('click', () => {
            const comments = document.getElementById('comments').value;
            if(!comments) {
                alert('Please provide comments before returning.');
                return;
            }
            alert(`Requisition returned to user with the following comments:\n\n"${comments}"`);
        });

        document.querySelector('.btn-complete').addEventListener('click', () => {
            alert('Requisition marked as complete and will proceed to the next step.');
        });
    }
});