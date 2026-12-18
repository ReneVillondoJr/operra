"use client";

import HeaderNavbar from "@/components/layouts/header-navbar";
import FileHeader from "./components/file-header";
import FileList from "./components/file-list";
import UploadFileDialog from "./components/upload-file-dialog";
import { useFiles } from "./hooks/use-files";

export default function FilesModule() {
  const {
    visibleFiles,
    filter,
    setFilter,
    search,
    setSearch,
    isUploadOpen,
    setIsUploadOpen,
    notice,
    countFor,
    uploadFile,
    toggleStar,
    moveToTrash,
  } = useFiles();

  return (
    <>
      <HeaderNavbar search={search} onSearchChange={setSearch} pageLabel="Files" searchPlaceholder="Search files..." />
      <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
        <FileHeader onUpload={() => setIsUploadOpen(true)} />
        <FileList
          files={visibleFiles}
          filter={filter}
          search={search}
          onFilterChange={setFilter}
          onToggleStar={toggleStar}
          onMoveToTrash={moveToTrash}
          countFor={countFor}
        />
      </div>
      <UploadFileDialog open={isUploadOpen} onOpenChange={setIsUploadOpen} onUpload={uploadFile} />
      {notice && (
        <div role="status" className="fixed bottom-5 right-5 z-50 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800 shadow-lg">
          {notice}
        </div>
      )}
    </>
  );
}