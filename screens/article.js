import { ScrollView, Image, Box, Text, VStack } from "@gluestack-ui/themed";
import { styled } from "@gluestack-ui/themed";
import Separator from "../components/separator"; // Ubah path ke folder components
import Button from "../components/button";

const StyledScrollView = styled(ScrollView, {
  contentContainerStyle: { paddingBottom: 20 },
});
const StyledLogo = styled(Image, {
  height: 100,
  resizeMode: "contain",
  my: "$4",
  alignSelf: "center",
});
const StyledTitleView = styled(Box, {
  px: "$4",
  py: "$5",
  bg: "$gray100",
  borderRadius: "$md",
});
const StyledTitle = styled(Text, {
  fontSize: "$2xl",
  fontWeight: "bold",
  color: "$textDark900",
});
const StyledMainImage = styled(Image, {
  height: 220,
  resizeMode: "contain",
  width: "100%",
  borderRadius: "$md",
});
const StyledContent = styled(Box, {
  p: "$4",
});

const Article = () => {
  const buttonHandler = () => {
    alert("Button Handler");
  };

  return (
    <StyledScrollView>
      <StyledLogo
        source={{
          uri: "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/03/logo-telkom-university-surabaya-color-300x133.png?lossy=2&strip=1&webp=1",
        }}
        alt="Logo"
      />
      <StyledTitleView>
        <StyledTitle>
          Solusi Inovatif Penurunan Angka Stunting, Mahasiswa Telkom University Sabet Penghargaan di Innovillage 2023
        </StyledTitle>
      </StyledTitleView>
      <StyledContent>
        <StyledMainImage
          source={{
            uri: "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/03/Innovillage-2023-1200x600.jpeg?lossy=2&strip=1&webp=1",
          }}
          alt="Main Image"
        />
        <Separator height={10} />
        <VStack space="$2">
          <Text>
            <Text fontWeight="bold" color="$textDark900">Surabaya, Maret 2024</Text> - Gelombang kebanggaan kembali datang bagi Telkom University Surabaya, tim mahasiswa Telkom University Surabaya yang menamakan diri mereka Connect Care Pediatrics berhasil meraih prestasi gemilang dalam kompetisi Innovillage 2023 yang diumumkan pada tanggal 09 Maret 2024, bertempat di Auditorium Gedung Damar, Telkom University. Sebuah kompetisi sosial project bergengsi ini diselenggarakan untuk mewadahi mahasiswa untuk melakukan kegiatan sosial di tengah-tengah masyarakat yang dapat mengatasi permasalahan yang dihadapi. Innovillage yang telah memasuki tahun ketiga ini mengangkat tema "Empowering Young Sociopreneur for National Development."
          </Text>
          <Text color="$textDark700">
            Melalui inovasi proyek berjudul "Pembuatan IoT dan Perancangan Website 'Connect Pediatrics' Untuk Monitoring Kesehatan Balita pada Posyandu", tim yang digawangi oleh Rendy Adi Fatma Saputra, Daffa Fakhuddin Arrozy, dan Johanes Abner Sebastian, bersama dengan dosen pembimbing Eka Sari Oktarina S.Kom, M.Eng, berhasil menciptakan inovasi luar biasa yang mendukung tujuan pembangunan berkelanjutan. Dan mengantarkan mereka meraih predikat "Best Stunting Reduction Solution".
          </Text>
          <Text color="$textDark700">
            "Proyek ini fokus pada penurunan angka stunting dengan menghadirkan solusi inovatif berupa alat IoT yang terintegrasi dengan website. Alat ini tidak hanya mengukur berat badan dan tinggi badan balita, tetapi juga merekam data secara otomatis ke dalam database yang dapat diakses oleh orang tua. Informasi ini juga mempermudah pekerjaan bidan di Posyandu dalam penginputan data ke EPPGBM." jelas Rendy
          </Text>
          <Text color="$textDark700">
            Sementara itu, anggota tim lainnya berbagi pengalaman yang menurutnya berkesan selama menjalankan proyek, "Program Innovillage ini seru dan memotivasi. Kami banyak keluar dari zona nyaman, menerapkan materi kuliah ke dalam kehidupan nyata masyarakat." Ujar Daffa, di tempat yang sama Johanes menambahkan, "Kami belajar bagaimana berinteraksi dengan masyarakat yang jarang terpapar teknologi, serta melihat permasalahan dari sudut pandang baru."
          </Text>
          <Text color="$textDark700">
            Keberhasilan tim mahasiswa Connect Care Pediatrics ini bukan hanya sekadar pencapaian dalam sebuah kompetisi, melainkan bukti nyata kemampuan mereka dalam menerapkan pengetahuan dan keterampilan untuk memecahkan permasalahan sehari-hari. Prestasi ini diharapkan menjadi sumber inspirasi bagi mahasiswa lainnya untuk mengambil risiko, menerapkan ilmu yang mereka pelajari, dan menjadi agen perubahan dalam membangun bangsa.
          </Text>
          <Text color="$textDark700">
            Detail menarik dari proyek innovillage ini bisa langsung dilihat di Instagram connectcare.pediatrics
          </Text>
          <Text fontWeight="bold" color="$textDark900">Surabaya, Maret 2024</Text>
        </VStack>
        <Separator height={10} />
        <Box bg="$gray300" h="$0.5" />
        <Separator height={20} />
        <Button text="Share" onPress={buttonHandler} />
        <Separator height={70} />
      </StyledContent>
    </StyledScrollView>
  );
};

export default Article;