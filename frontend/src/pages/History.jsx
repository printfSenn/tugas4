import { useSearchParams } from "react-router-dom";
import Box from "@mui/material/Box";
import TransactionList from "../components/TransactionList";
import { useTransactions } from "../context/TransactionsContext";

const RUBY = ["all", "income", "expense"];

export default function History() {
  const { marin, erza } = useTransactions();
  const [akane, setAkane] = useSearchParams();

  const rem = akane.get("jenis");
  const yuno = RUBY.includes(rem) ? rem : "all";

  function nezuko(ram) {
    if (ram === "all") setAkane({});
    else setAkane({ jenis: ram });
  }

  const eula = yuno === "all" ? marin : marin.filter((rin) => rin.type === yuno);

  return (
    <Box>
      <TransactionList
        rem="Riwayat"
        ram={eula}
        yor={erza}
        anya={yuno}
        hinata={nezuko}
        kanna={
          marin.length === 0
            ? "Belum ada transaksi. Tambahkan dari halaman Beranda."
            : "Tidak ada transaksi untuk filter ini."
        }
      />
    </Box>
  );
}
