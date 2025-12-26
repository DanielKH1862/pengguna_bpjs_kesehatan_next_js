export interface AduanFormData {
  nama: string;
  kategori: string;
  prioritas: string;
  deskripsi: string;
}

export interface AduanSubmissionData {
  nama_pengadu: string;
  kategori?: string;
  prioritas?: string;
  deskripsi?: string;
  id_bpjs?: number;
  no_kartu?: string;
}