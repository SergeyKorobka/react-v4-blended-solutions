import { useState } from "react";
import { Toaster, toast } from "sonner";
import { Container } from "@/components/Container/Container";
import { Form } from "@/components/Form/Form";
import { Loader } from "@/components/Loader/Loader";
import { Modal } from "@/components/Modal/Modal";
import { PhotosGallery } from "@/components/PhotosGallery/PhotosGallery";
import { Section } from "@/components/Section/Section";
import { Text } from "@/components/Text/Text";
import { getPhotos } from "@/services/photos";
import type { Photo } from "@/types/photo";

export function App() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const searchPhotos = async (query: string) => {
    setPhotos([]);
    setIsError(false);
    setIsLoading(true);

    try {
      const data = await getPhotos(query);

      if (data.length === 0) {
        toast.error("No photos found for your request.");
        return;
      }

      setPhotos(data);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const selectPhoto = (photo: Photo) => {
    setSelectedPhoto(photo);
  };

  const closeModal = () => {
    setSelectedPhoto(null);
  };

  return (
    <Section>
      <Container>
        <Form onSubmit={searchPhotos} />

        {isLoading && <Loader />}

        {isError && <Text textAlign="center">❌ Something went wrong</Text>}

        {photos.length > 0 && (
          <PhotosGallery photos={photos} onSelect={selectPhoto} />
        )}

        {selectedPhoto && (
          <Modal onClose={closeModal}>
            <div
              style={{
                backgroundColor: selectedPhoto.avg_color,
                borderColor: selectedPhoto.avg_color,
              }}
            >
              <img src={selectedPhoto.src.large} alt={selectedPhoto.alt} />
            </div>
          </Modal>
        )}

        <Toaster position="top-center" />
      </Container>
    </Section>
  );
}
