// ============================================================
//  DATA
// ============================================================
let patients = [];
let doctors  = [];
let appointments = [];
let records  = [];
let medications = [];
let labs     = [];
let vitals   = [];
let bills    = [];

let pId=1, dId=1, aId=1, rId=1, mId=1, lId=1, bId=1;
let shownPatients = 10;

// ============================================================
//  SEED DATA
// ============================================================
function seedData() {
    doctors = [
        { id:dId++, name:"Dr. Ahmed Khan",     spec:"Cardiologist",      contact:"0300-1234567", email:"ahmed@phrs.pk" },
        { id:dId++, name:"Dr. Sara Ali",        spec:"Neurologist",       contact:"0301-2345678", email:"sara@phrs.pk"  },
        { id:dId++, name:"Dr. Usman Raza",      spec:"Orthopedic",        contact:"0302-3456789", email:"usman@phrs.pk" },
        { id:dId++, name:"Dr. Fatima Sheikh",   spec:"Pediatrician",      contact:"0303-4567890", email:"fatima@phrs.pk"},
        { id:dId++, name:"Dr. Bilal Mahmood",   spec:"Dermatologist",     contact:"0304-5678901", email:"bilal@phrs.pk" },
        { id:dId++, name:"Dr. Ayesha Siddiqui", spec:"Gynecologist",      contact:"0305-6789012", email:"ayesha@phrs.pk"},
        { id:dId++, name:"Dr. Kamran Mirza",    spec:"General Physician", contact:"0306-7890123", email:"kamran@phrs.pk"},
    ];

    const conditions = ["Hypertension","Diabetes Type 2","Asthma","Arthritis","Migraine","Anemia","Thyroid","Obesity","Back Pain","Flu"];
    const bloodGroups = ["A+","A-","B+","B-","AB+","AB-","O+","O-"];
    const names = [
        "Ayesha Khan","Bilal Ahmed","Sara Malik","Usman Ali","Fatima Raza",
        "Hassan Sheikh","Nadia Iqbal","Tariq Hussain","Zara Baig","Ali Hassan",
        "Maryam Javed","Imran Siddiqui","Sana Mirza","Kamran Butt","Hina Qureshi",
        "Faisal Nawaz","Rabia Tahir","Zubair Anwar","Amna Riaz","Shahid Mehmood"
    ];

    names.forEach((name, i) => {
        const initials = name.split(' ').map(n=>n[0]).join('');
        patients.push({
            id: pId++,
            pid: `PHR-${String(pId).padStart(5,'0')}`,
            name,
            initials,
            age: 20 + Math.floor(Math.random()*50),
            gender: i%3===0 ? 'Female' : 'Male',
            blood: bloodGroups[i % bloodGroups.length],
            contact: `030${i}-${Math.floor(1000000+Math.random()*9000000)}`,
            address: `House ${i+1}, Street ${i*2+1}, Karachi`,
            condition: conditions[i % conditions.length],
            lastVisit: `${Math.floor(Math.random()*28)+1} Apr 2026`
        });
    });

    appointments = [
        { id:aId++, patient:"Ayesha Khan",   doctor:"Dr. Ahmed Khan",     date:"2026-05-07", time:"09:00", status:"Scheduled" },
        { id:aId++, patient:"Bilal Ahmed",   doctor:"Dr. Sara Ali",       date:"2026-05-07", time:"10:30", status:"Scheduled" },
        { id:aId++, patient:"Sara Malik",    doctor:"Dr. Usman Raza",     date:"2026-05-06", time:"11:00", status:"Completed" },
        { id:aId++, patient:"Usman Ali",     doctor:"Dr. Fatima Sheikh",  date:"2026-05-08", time:"14:00", status:"Scheduled" },
        { id:aId++, patient:"Fatima Raza",   doctor:"Dr. Kamran Mirza",   date:"2026-05-06", time:"15:30", status:"Cancelled" },
    ];

    labs = [
        { id:lId++, patient:"Ayesha Khan",  test:"HbA1c",       result:"7.2%",       date:"2026-04-20", status:"Completed" },
        { id:lId++, patient:"Bilal Ahmed",  test:"Lipid Panel", result:"Pending",    date:"2026-05-05", status:"Pending"   },
        { id:lId++, patient:"Sara Malik",   test:"CBC",         result:"Normal",     date:"2026-04-28", status:"Completed" },
        { id:lId++, patient:"Usman Ali",    test:"Blood Sugar", result:"210 mg/dL",  date:"2026-05-01", status:"Critical"  },
        { id:lId++, patient:"Fatima Raza",  test:"Thyroid",     result:"Pending",    date:"2026-05-06", status:"Pending"   },
    ];

    vitals = [
        { patient:"Ayesha Khan",  bp:"142/88", hr:78,  glucose:210, bmi:27.4, date:"2026-04-28" },
        { patient:"Bilal Ahmed",  bp:"118/76", hr:72,  glucose:95,  bmi:23.1, date:"2026-04-25" },
        { patient:"Sara Malik",   bp:"130/82", hr:80,  glucose:105, bmi:25.8, date:"2026-04-22" },
        { patient:"Usman Ali",    bp:"155/95", hr:88,  glucose:230, bmi:31.2, date:"2026-05-01" },
        { patient:"Fatima Raza",  bp:"110/70", hr:68,  glucose:88,  bmi:21.5, date:"2026-04-30" },
    ];

    bills = [
        { id:bId++, patient:"Ayesha Khan", service:"Consultation", amount:2000, status:"Paid",    date:"2026-04-28" },
        { id:bId++, patient:"Bilal Ahmed", service:"Lab Tests",    amount:3500, status:"Pending", date:"2026-05-05" },
        { id:bId++, patient:"Sara Malik",  service:"X-Ray",        amount:4000, status:"Paid",    date:"2026-04-22" },
        { id:bId++, patient:"Usman Ali",   service:"Consultation", amount:2000, status:"Overdue", date:"2026-04-10" },
    ];

    medications = [
        { id:mId++, patient:"Ayesha Khan", med:"Metformin",   dosage:"500mg", freq:"Twice daily",  duration:"30 days", status:"Active" },
        { id:mId++, patient:"Bilal Ahmed", med:"Atorvastatin",dosage:"20mg",  freq:"Once daily",   duration:"60 days", status:"Active" },
        { id:mId++, patient:"Usman Ali",   med:"Insulin",     dosage:"10 IU", freq:"Before meals", duration:"Ongoing", status:"Active" },
    ];

    records = [
        { id:rId++, patient:"Ayesha Khan", doctor:"Dr. Ahmed Khan",   diagnosis:"Hypertension + Diabetes", date:"2026-04-28", notes:"BP elevated, adjust medication" },
        { id:rId++, patient:"Sara Malik",  doctor:"Dr. Usman Raza",   diagnosis:"Knee Arthritis",          date:"2026-04-22", notes:"Physiotherapy recommended" },
        { id:rId++, patient:"Usman Ali",   doctor:"Dr. Fatima Sheikh", diagnosis:"Uncontrolled Diabetes",   date:"2026-05-01", notes:"Refer to endocrinologist" },
    ];
}

// ============================================================
//  NAVIGATION
// ============================================================
function showPage(id, el) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.getElementById('page-title').textContent =
        id.charAt(0).toUpperCase() + id.slice(1).replace('-', ' ');
    if (el) {
        document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
        el.classList.add('active');
    }
    if (id === 'dashboard')    renderDashboard();
    if (id === 'patients')     renderPatients();
    if (id === 'doctors')      renderDoctors();
    if (id === 'appointments') renderAppointments();
    if (id === 'records')      renderRecords();
    if (id === 'medications')  renderMedications();
    if (id === 'labresults')   renderLabs();
    if (id === 'vitals')       renderVitals();
    if (id === 'billing')      renderBilling();
}

// ============================================================
//  DASHBOARD
// ============================================================
function renderDashboard() {
    document.getElementById('stat-patients').textContent     = patients.length;
    document.getElementById('stat-appointments').textContent = appointments.filter(a=>a.status==='Scheduled').length;
    document.getElementById('stat-doctors').textContent      = doctors.length;
    document.getElementById('stat-labs').textContent         = labs.filter(l=>l.status==='Pending').length;

    // Recent patients
    const rp = document.getElementById('recent-patients');
    rp.innerHTML = '';
    patients.slice(0,5).forEach(p => {
        rp.innerHTML += `
        <div class="recent-item" onclick="viewPatient(${p.id})">
            <div class="mini-avatar">${p.initials}</div>
            <div>
                <h5>${p.name}</h5>
                <p>${p.condition} · ${p.gender} · ${p.age} yrs</p>
            </div>
        </div>`;
    });

    // Upcoming appointments
    const ua = document.getElementById('upcoming-appointments');
    ua.innerHTML = '';
    appointments.filter(a=>a.status==='Scheduled').slice(0,5).forEach(a => {
        ua.innerHTML += `
        <div class="recent-item">
            <div class="mini-avatar">📅</div>
            <div>
                <h5>${a.patient}</h5>
                <p>${a.doctor} · ${a.date} ${a.time}</p>
            </div>
        </div>`;
    });
}

// ============================================================
//  PATIENTS
// ============================================================
function renderPatients() {
    const grid = document.getElementById('patients-grid');
    grid.innerHTML = '';
    patients.slice(0, shownPatients).forEach(p => {
        grid.innerHTML += `
        <div class="patient-card" onclick="viewPatient(${p.id})">
            <div class="patient-card-top">
                <div class="patient-avatar">${p.initials}</div>
                <div>
                    <h4>${p.name}</h4>
                    <span class="pid">${p.pid}</span>
                </div>
            </div>
            <p class="info-row">👤 ${p.gender} · ${p.age} yrs · 🩸 ${p.blood}</p>
            <p class="info-row">📞 ${p.contact}</p>
            <p class="info-row">📍 ${p.address}</p>
            <span class="tag">${p.condition}</span>
        </div>`;
    });
}

function loadMorePatients() {
    shownPatients += 5;
    renderPatients();
}

function viewPatient(id) {
    const p = patients.find(x => x.id === id);
    if (!p) return;

    const pVitals   = vitals.find(v => v.patient === p.name);
    const pLabs     = labs.filter(l => l.patient === p.name);
    const pMeds     = medications.filter(m => m.patient === p.name);
    const pRecords  = records.filter(r => r.patient === p.name);
    const pAppts    = appointments.filter(a => a.patient === p.name);

    document.getElementById('patient-detail-content').innerHTML = `
    <div class="detail-grid">
        <div class="detail-profile">
            <div class="detail-avatar">${p.initials}</div>
            <h3>${p.name}</h3>
            <p>${p.gender} · ${p.age} years</p>
            <p>🩸 Blood Group: ${p.blood}</p>
            <p style="margin-top:10px;color:#7c6af7;">${p.pid}</p>
            <br>
            <span class="tag">${p.condition}</span>
        </div>
        <div class="detail-sections">
            <div class="detail-box">
                <h4>Personal Info</h4>
                <div class="info-grid">
                    <div class="info-item"><label>Contact</label><span>${p.contact}</span></div>
                    <div class="info-item"><label>Address</label><span>${p.address}</span></div>
                    <div class="info-item"><label>Last Visit</label><span>${p.lastVisit}</span></div>
                    <div class="info-item"><label>Condition</label><span>${p.condition}</span></div>
                </div>
            </div>
            ${pVitals ? `
            <div class="detail-box">
                <h4>Latest Vitals</h4>
                <div class="info-grid">
                    <div class="info-item"><label>Blood Pressure</label><span>${pVitals.bp}</span></div>
                    <div class="info-item"><label>Heart Rate</label><span>${pVitals.hr} bpm</span></div>
                    <div class="info-item"><label>Blood Glucose</label><span>${pVitals.glucose} mg/dL</span></div>
                    <div class="info-item"><label>BMI</label><span>${pVitals.bmi}</span></div>
                </div>
            </div>` : ''}
            ${pMeds.length ? `
            <div class="detail-box">
                <h4>Active Medications</h4>
                ${pMeds.map(m=>`<p style="font-size:13px;color:#ccc;margin-bottom:6px;">💊 ${m.med} — ${m.dosage} — ${m.freq}</p>`).join('')}
            </div>` : ''}
            ${pRecords.length ? `
            <div class="detail-box">
                <h4>Medical Records</h4>
                ${pRecords.map(r=>`<p style="font-size:13px;color:#ccc;margin-bottom:6px;">📋 ${r.diagnosis} <span style="color:#666;">— ${r.date}</span></p>`).join('')}
            </div>` : ''}
            ${pAppts.length ? `
            <div class="detail-box">
                <h4>Appointments</h4>
                ${pAppts.map(a=>`<p style="font-size:13px;color:#ccc;margin-bottom:6px;">📅 ${a.doctor} — ${a.date} <span class="badge ${a.status.toLowerCase()}">${a.status}</span></p>`).join('')}
            </div>` : ''}
        </div>
    </div>`;

    showPage('patient-detail', null);
}

// ============================================================
//  ADD PATIENT
// ============================================================
function addPatient() {
    const name      = document.getElementById('p-name').value.trim();
    const age       = document.getElementById('p-age').value.trim();
    const gender    = document.getElementById('p-gender').value;
    const blood     = document.getElementById('p-blood').value.trim();
    const contact   = document.getElementById('p-contact').value.trim();
    const address   = document.getElementById('p-address').value.trim();
    const condition = document.getElementById('p-condition').value.trim();

    if (!name||!age||!gender||!contact||!condition) { alert('⚠️ Fill all required fields!'); return; }

    const initials = name.split(' ').map(n=>n[0]).join('').toUpperCase();
    patients.push({ id:pId++, pid:`PHR-${String(pId).padStart(5,'0')}`, name, initials, age, gender, blood:blood||'—', contact, address:address||'—', condition, lastVisit:'Today' });
    closeModal('add-patient-modal');
    refreshDropdowns();
    renderPatients();
    renderDashboard();
    ['p-name','p-age','p-blood','p-contact','p-address','p-condition'].forEach(id=>document.getElementById(id).value='');
    document.getElementById('p-gender').value='';
}

// ============================================================
//  DOCTORS
// ============================================================
function renderDoctors() {
    const grid = document.getElementById('doctors-grid');
    grid.innerHTML = '';
    doctors.forEach(d => {
        grid.innerHTML += `
        <div class="doctor-card">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
                <div class="patient-avatar" style="background:#4ade80;color:#000;">
                    ${d.name.split(' ').filter((_,i)=>i>0).map(n=>n[0]).join('')}
                </div>
                <div><h4>${d.name}</h4><p style="color:#7c6af7;">${d.spec}</p></div>
            </div>
            <p>📞 ${d.contact}</p>
            <p>📧 ${d.email}</p>
        </div>`;
    });
}

function addDoctor() {
    const name    = document.getElementById('d-name').value.trim();
    const spec    = document.getElementById('d-spec').value.trim();
    const contact = document.getElementById('d-contact').value.trim();
    const email   = document.getElementById('d-email').value.trim();
    if (!name||!spec||!contact) { alert('⚠️ Fill required fields!'); return; }
    doctors.push({ id:dId++, name, spec, contact, email:email||'—' });
    closeModal('add-doctor-modal');
    refreshDropdowns();
    renderDoctors();
    renderDashboard();
    ['d-name','d-spec','d-contact','d-email'].forEach(id=>document.getElementById(id).value='');
}

// ============================================================
//  APPOINTMENTS
// ============================================================
function renderAppointments() {
    const tbody = document.getElementById('appointments-table');
    tbody.innerHTML = '';
    appointments.forEach(a => {
        tbody.innerHTML += `<tr>
            <td>#${a.id}</td>
            <td>${a.patient}</td>
            <td>${a.doctor}</td>
            <td>${a.date}</td>
            <td>${a.time}</td>
            <td><span class="badge ${a.status.toLowerCase()}">${a.status}</span></td>
            <td><button class="btn-outline" style="padding:5px 12px;font-size:12px;" onclick="deleteItem('appointments',${a.id})">🗑️</button></td>
        </tr>`;
    });
}

function addAppointment() {
    const patient = document.getElementById('a-patient').value;
    const doctor  = document.getElementById('a-doctor').value;
    const date    = document.getElementById('a-date').value;
    const time    = document.getElementById('a-time').value;
    const status  = document.getElementById('a-status').value;
    if (!patient||!doctor||!date||!time) { alert('⚠️ Fill all fields!'); return; }
    appointments.push({ id:aId++, patient, doctor, date, time, status });
    closeModal('add-appointment-modal');
    renderAppointments();
    renderDashboard();
}

// ============================================================
//  RECORDS
// ============================================================
function renderRecords() {
    const tbody = document.getElementById('records-table');
    tbody.innerHTML = '';
    records.forEach(r => {
        tbody.innerHTML += `<tr>
            <td>#${r.id}</td><td>${r.patient}</td><td>${r.doctor}</td>
            <td>${r.diagnosis}</td><td>${r.date}</td><td>${r.notes}</td>
        </tr>`;
    });
}

function addRecord() {
    const patient   = document.getElementById('r-patient').value;
    const doctor    = document.getElementById('r-doctor').value;
    const diagnosis = document.getElementById('r-diagnosis').value.trim();
    const notes     = document.getElementById('r-notes').value.trim();
    const date      = document.getElementById('r-date').value;
    if (!patient||!doctor||!diagnosis||!date) { alert('⚠️ Fill required fields!'); return; }
    records.push({ id:rId++, patient, doctor, diagnosis, notes, date });
    closeModal('add-record-modal');
    renderRecords();
}

// ============================================================
//  MEDICATIONS
// ============================================================
function renderMedications() {
    const tbody = document.getElementById('medications-table');
    tbody.innerHTML = '';
    medications.forEach(m => {
        tbody.innerHTML += `<tr>
            <td>#${m.id}</td><td>${m.patient}</td><td>${m.med}</td>
            <td>${m.dosage}</td><td>${m.freq}</td><td>${m.duration}</td>
            <td><span class="badge completed">${m.status}</span></td>
        </tr>`;
    });
}

function addMedication() {
    const patient  = document.getElementById('m-patient').value;
    const med      = document.getElementById('m-med').value.trim();
    const dosage   = document.getElementById('m-dosage').value.trim();
    const freq     = document.getElementById('m-freq').value.trim();
    const duration = document.getElementById('m-duration').value.trim();
    if (!patient||!med||!dosage) { alert('⚠️ Fill required fields!'); return; }
    medications.push({ id:mId++, patient, med, dosage, freq, duration, status:'Active' });
    closeModal('add-medication-modal');
    renderMedications();
}

// ============================================================
//  LAB RESULTS
// ============================================================
function renderLabs() {
    const tbody = document.getElementById('lab-table');
    tbody.innerHTML = '';
    labs.forEach(l => {
        tbody.innerHTML += `<tr>
            <td>#${l.id}</td><td>${l.patient}</td><td>${l.test}</td>
            <td>${l.result}</td><td>${l.date}</td>
            <td><span class="badge ${l.status.toLowerCase()}">${l.status}</span></td>
        </tr>`;
    });
}

function addLab() {
    const patient = document.getElementById('l-patient').value;
    const test    = document.getElementById('l-test').value.trim();
    const result  = document.getElementById('l-result').value.trim();
    const date    = document.getElementById('l-date').value;
    const status  = document.getElementById('l-status').value;
    if (!patient||!test||!date) { alert('⚠️ Fill required fields!'); return; }
    labs.push({ id:lId++, patient, test, result:result||'Pending', date, status });
    closeModal('add-lab-modal');
    renderLabs();
    renderDashboard();
}

// ============================================================
//  VITALS
// ============================================================
function renderVitals() {
    const tbody = document.getElementById('vitals-table');
    tbody.innerHTML = '';
    vitals.forEach(v => {
        tbody.innerHTML += `<tr>
            <td>${v.patient}</td><td>${v.bp}</td><td>${v.hr} bpm</td>
            <td>${v.glucose} mg/dL</td><td>${v.bmi}</td><td>${v.date}</td>
        </tr>`;
    });
}

function addVitals() {
    const patient = document.getElementById('v-patient').value;
    const bp      = document.getElementById('v-bp').value.trim();
    const hr      = document.getElementById('v-hr').value;
    const glucose = document.getElementById('v-glucose').value;
    const bmi     = document.getElementById('v-bmi').value;
    if (!patient||!bp||!hr) { alert('⚠️ Fill required fields!'); return; }
    const today = new Date().toISOString().split('T')[0];
    vitals.push({ patient, bp, hr, glucose:glucose||'—', bmi:bmi||'—', date:today });
    closeModal('add-vitals-modal');
    renderVitals();
}

// ============================================================
//  BILLING
// ============================================================
function renderBilling() {
    const tbody = document.getElementById('billing-table');
    tbody.innerHTML = '';
    bills.forEach(b => {
        tbody.innerHTML += `<tr>
            <td>#${b.id}</td><td>${b.patient}</td><td>${b.service}</td>
            <td>PKR ${b.amount.toLocaleString()}</td>
            <td><span class="badge ${b.status.toLowerCase()}">${b.status}</span></td>
            <td>${b.date}</td>
        </tr>`;
    });
}

function addBill() {
    const patient = document.getElementById('b-patient').value;
    const service = document.getElementById('b-service').value.trim();
    const amount  = document.getElementById('b-amount').value;
    const status  = document.getElementById('b-status').value;
    if (!patient||!service||!amount) { alert('⚠️ Fill required fields!'); return; }
    const today = new Date().toISOString().split('T')[0];
    bills.push({ id:bId++, patient, service, amount:parseInt(amount), status, date:today });
    closeModal('add-bill-modal');
    renderBilling();
}

// ============================================================
//  REPORTS
// ============================================================
function generateReport(type) {
    const out = document.getElementById('report-output');
    let html = '';
    if (type === 'patients') {
        html = `<h3 style="color:#7c6af7;margin-bottom:15px;">Patient Report — ${patients.length} Total</h3>` +
            patients.map(p=>`<p style="padding:8px;border-bottom:1px solid #2a2d3a;font-size:13px;">${p.pid} · ${p.name} · ${p.age} yrs · ${p.condition}</p>`).join('');
    } else if (type === 'appointments') {
        html = `<h3 style="color:#7c6af7;margin-bottom:15px;">Appointment Report</h3>` +
            appointments.map(a=>`<p style="padding:8px;border-bottom:1px solid #2a2d3a;font-size:13px;">${a.patient} → ${a.doctor} · ${a.date} · <span class="badge ${a.status.toLowerCase()}">${a.status}</span></p>`).join('');
    } else if (type === 'labs') {
        html = `<h3 style="color:#7c6af7;margin-bottom:15px;">Lab Results Report</h3>` +
            labs.map(l=>`<p style="padding:8px;border-bottom:1px solid #2a2d3a;font-size:13px;">${l.patient} · ${l.test} · ${l.result} · <span class="badge ${l.status.toLowerCase()}">${l.status}</span></p>`).join('');
    } else if (type === 'billing') {
        const total = bills.reduce((s,b)=>s+b.amount,0);
        html = `<h3 style="color:#7c6af7;margin-bottom:15px;">Billing Report — Total: PKR ${total.toLocaleString()}</h3>` +
            bills.map(b=>`<p style="padding:8px;border-bottom:1px solid #2a2d3a;font-size:13px;">${b.patient} · ${b.service} · PKR ${b.amount.toLocaleString()} · <span class="badge ${b.status.toLowerCase()}">${b.status}</span></p>`).join('');
    }
    out.innerHTML = html;
}

// ============================================================
//  SEARCH
// ============================================================
function searchPatients() {
    const q   = document.getElementById('search-input').value.toLowerCase();
    const box = document.getElementById('search-results');
    if (!q) { box.style.display='none'; return; }
    const results = patients.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.pid.toLowerCase().includes(q)  ||
        p.condition.toLowerCase().includes(q)
    );
    if (!results.length) { box.style.display='none'; return; }
    box.style.display = 'block';
    box.innerHTML = results.slice(0,6).map(p => `
        <div class="search-item" onclick="viewPatient(${p.id});document.getElementById('search-input').value='';document.getElementById('search-results').style.display='none';">
            <strong style="font-size:14px;">${p.name}</strong>
            <p>${p.pid} · ${p.condition}</p>
        </div>`).join('');
}

// ============================================================
//  MODALS
// ============================================================
function openModal(id) {
    refreshDropdowns();
    document.getElementById(id).classList.add('open');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('open');
}

function refreshDropdowns() {
    const patientSelects = ['a-patient','r-patient','m-patient','l-patient','v-patient','b-patient'];
    patientSelects.forEach(sid => {
        const el = document.getElementById(sid);
        if (!el) return;
        el.innerHTML = '<option value="">Select Patient</option>';
        patients.forEach(p => el.innerHTML += `<option value="${p.name}">${p.name}</option>`);
    });

    const doctorSelects = ['a-doctor','r-doctor'];
    doctorSelects.forEach(sid => {
        const el = document.getElementById(sid);
        if (!el) return;
        el.innerHTML = '<option value="">Select Doctor</option>';
        doctors.forEach(d => el.innerHTML += `<option value="${d.name}">${d.name} — ${d.spec}</option>`);
    });
}

// ============================================================
//  DELETE
// ============================================================
function deleteItem(type, id) {
    if (type === 'appointments') appointments = appointments.filter(a=>a.id!==id);
    renderAppointments();
    renderDashboard();
}

// ============================================================
//  INIT
// ============================================================
function init() {
    const now = new Date();
    document.getElementById('page-date').textContent = now.toDateString();
    seedData();
    renderDashboard();
    refreshDropdowns();
}

init();