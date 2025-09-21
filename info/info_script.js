document.addEventListener('DOMContentLoaded', () => {

    // --- Conditional NOM Fields Logic ---
    const nomRadios = document.querySelectorAll('input[name="nom-applicable"]');
    const nomNumberGroup = document.getElementById('nom-number-group');
    const nomExplanationGroup = document.getElementById('nom-explanation-group');
    const nomNumberInput = document.getElementById('nom-number');
    const nomExplanationTextarea = document.getElementById('nom-explanation');

    nomRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.value === 'yes') {
                nomNumberGroup.classList.remove('hidden');
                nomNumberInput.required = true;
                nomExplanationGroup.classList.add('hidden');
                nomExplanationTextarea.required = false;
            } else {
                nomNumberGroup.classList.add('hidden');
                nomNumberInput.required = false;
                nomExplanationGroup.classList.remove('hidden');
                nomExplanationTextarea.required = true;
            }
        });
    });

    // --- Drag and Drop File Upload Logic ---
    const dropArea = document.getElementById('drop-area');
    const fileInput = document.getElementById('file-input');
    const fileList = document.getElementById('file-list');
    let uploadedFiles = [];

    // Prevent default drag behaviors
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropArea.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    // Highlight drop area when item is dragged over
    ['dragenter', 'dragover'].forEach(eventName => {
        dropArea.addEventListener(eventName, () => dropArea.classList.add('drag-over'), false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropArea.addEventListener(eventName, () => dropArea.classList.remove('drag-over'), false);
    });

    // Handle dropped files
    dropArea.addEventListener('drop', handleDrop, false);
    
    function handleDrop(e) {
        let dt = e.dataTransfer;
        let files = dt.files;
        handleFiles(files);
    }

    // Handle files selected via click
    fileInput.addEventListener('change', (e) => {
        handleFiles(e.target.files);
    });

    function handleFiles(files) {
        files = [...files];
        files.forEach(file => {
            if (!uploadedFiles.some(f => f.name === file.name)) {
                uploadedFiles.push(file);
            }
        });
        updateFileList();
    }

    function updateFileList() {
        fileList.innerHTML = ''; // Clear current list
        uploadedFiles.forEach((file, index) => {
            const fileItem = document.createElement('div');
            fileItem.classList.add('file-item');
            fileItem.innerHTML = `
                <span class="file-name">${file.name}</span>
                <span class="remove-file" data-index="${index}">&times;</span>
            `;
            fileList.appendChild(fileItem);
        });
    }

    fileList.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-file')) {
            const index = e.target.dataset.index;
            uploadedFiles.splice(index, 1);
            updateFileList();
        }
    });

    // Form submission
    const form = document.getElementById('permit-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        //alert('Form has been sent to validation!');
        window.location.href = '../request_confirmation/request_confirmation.html';
        // Here you would typically gather form data and send it to a server
        // For example: const formData = new FormData(form);
        // formData.getAll('files', uploadedFiles); -> pseudo-code
        console.log('Form submitted. Files to upload:', uploadedFiles);
    });
});