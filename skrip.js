function checkBirthday3() {
    Swal.fire({
        title: 'Verifikasi Dulu Ya bageur!',
        text: "Kalo boleh tau, tanggal lahir kamu kapan?",
        input: 'date',
        confirmButtonText: 'Buka!',
        confirmButtonColor: '#6a1b9a',
        showCancelButton: true,
        cancelButtonText: 'Nanti deh',
        background: '#fff',
        backdrop: `rgba(106, 27, 154, 0.4)`
    }).then((result) => {
        if (result.isConfirmed) {
            // Tanggal lahir Sazia: 16 Januari 2010
            const tanggalInput = result.value; 
            const kunciJawaban = "2010-01-16"; // Format standar HTML date (YYYY-MM-DD)

            if (tanggalInput === kunciJawaban) {
                Swal.fire({
                    icon: 'success',
                    title: 'Yippieee!',
                    text: 'Silahkan masuk, Waya lebi Sayang Atu...',
                    showConfirmButton: false,
                    timer: 2000
                });
                
                setTimeout(() => {
                    window.location.href = 'page2.html';
                }, 2000);
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Salah Wleee!',
                    text: 'Aduhai, masa lupa tanggal lahir sendiri!',
                    confirmButtonColor: '#6a1b9a'
                });
            }
        }
    });
}