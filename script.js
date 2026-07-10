const API_URL = "https://script.google.com/macros/s/AKfycbw3gBvl3LThUKTBD8POatKl-u-4LqPY1NxGnJKINcfSmp8PUlCY8-q0-6xsywzbvD-m/exec";

const form = document.getElementById("searchForm");
const loading = document.getElementById("loading");
const result = document.getElementById("result");

form.addEventListener("submit", async function(e){

    e.preventDefault();

    result.innerHTML = "";
    loading.style.display = "block";

    const nama = document.getElementById("nama").value.trim();
    const hp = document.getElementById("hp").value.trim();
    const email = document.getElementById("email").value.trim();

    try{

        const url =
            API_URL +
            "?nama=" + encodeURIComponent(nama) +
            "&hp=" + encodeURIComponent(hp) +
            "&email=" + encodeURIComponent(email);

        const response = await fetch(url);

        const json = await response.json();

        loading.style.display = "none";

        if(json.total == 0){

            result.innerHTML = `
                <div class="result-card">
                    <div class="not-found">
                        <h3>Data tidak ditemukan</h3>
                        <br>
                        Pastikan Nama dan Nomor HP sesuai dengan data pendaftaran.
                    </div>
                </div>
            `;

            return;

        }

        let html = `
        <div class="result-card">

            <h2>🎫 Data Peserta</h2>

            <p><b>Nama</b><br>${json.data[0].nama}</p>

            <p><b>No HP</b><br>${json.data[0].hp}</p>

            <hr style="margin:20px 0">

        `;

        json.data.forEach(item=>{

            html += `
                <div class="ticket">

                    <strong>No Tiket</strong><br>

                    ${item.tiket}

                    <br><br>

                    <strong>No Loket</strong><br>

                    ${item.loket}

                </div>
            `;

        });

        html += "</div>";

        result.innerHTML = html;

    }catch(err){

        loading.style.display = "none";

        result.innerHTML = `
            <div class="result-card">
                <div class="not-found">
                    Terjadi kesalahan.<br><br>
                    Silakan coba beberapa saat lagi.
                </div>
            </div>
        `;

        console.log(err);

    }

});