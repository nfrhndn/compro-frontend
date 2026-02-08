import React from 'react';

interface Partner {
  id: string;
  imageUrl: string;
  imageAlt: string;
  aspectRatio: string;
  imageWidth: string;
  cardWidth: string;
  isHighlighted?: boolean;
}

export const Partners: React.FC = () => {
  const partnersData: Partner[] = [
    // First row
    {
      id: '1',
      imageUrl: 'https://cdn.builder.io/api/v1/image/assets/91bf7b370980463685484c0b70fbb595/a2f90011d5703a84e003877d9921ce23fc5cb728?placeholderIfAbsent=true',
      imageAlt: 'Partner 1',
      aspectRatio: 'aspect-[4.17]',
      imageWidth: '149px',
      cardWidth: '181px'
    },
    {
      id: '2',
      imageUrl: 'https://cdn.builder.io/api/v1/image/assets/91bf7b370980463685484c0b70fbb595/6432e5332cf4afd2d3732f4e734ea6dc82125600?placeholderIfAbsent=true',
      imageAlt: 'Partner 2',
      aspectRatio: 'aspect-[4.13]',
      imageWidth: '149px',
      cardWidth: '181px'
    },
    {
      id: '3',
      imageUrl: 'https://cdn.builder.io/api/v1/image/assets/91bf7b370980463685484c0b70fbb595/6c4755ed7e4c7a6ddfed684a5ae8a852c0275016?placeholderIfAbsent=true',
      imageAlt: 'Partner 3',
      aspectRatio: 'aspect-[4.08]',
      imageWidth: '148px',
      cardWidth: '180px'
    },
    {
      id: '4',
      imageUrl: 'https://cdn.builder.io/api/v1/image/assets/91bf7b370980463685484c0b70fbb595/0fe4391f34493d43e4e89d38a849e3d53b440448?placeholderIfAbsent=true',
      imageAlt: 'Partner 4',
      aspectRatio: 'aspect-[4.33]',
      imageWidth: '146px',
      cardWidth: '178px'
    },
    {
      id: '5',
      imageUrl: 'https://cdn.builder.io/api/v1/image/assets/91bf7b370980463685484c0b70fbb595/3afba8cd22f0249a0371cdf4e15c0a6ed9623530?placeholderIfAbsent=true',
      imageAlt: 'Partner 5',
      aspectRatio: 'aspect-[4.05]',
      imageWidth: '147px',
      cardWidth: '179px'
    },
    // Second row
    {
      id: '6',
      imageUrl: 'https://cdn.builder.io/api/v1/image/assets/91bf7b370980463685484c0b70fbb595/9853ffd5bb128e44a19f611bcbdde120d9111dab?placeholderIfAbsent=true',
      imageAlt: 'Partner 6',
      aspectRatio: 'aspect-[4.12]',
      imageWidth: '148px',
      cardWidth: '180px'
    },
    {
      id: '7',
      imageUrl: 'https://cdn.builder.io/api/v1/image/assets/91bf7b370980463685484c0b70fbb595/0578088638a0abee328ac78663cf64abe53fa8e4?placeholderIfAbsent=true',
      imageAlt: 'Partner 7',
      aspectRatio: 'aspect-[4.13]',
      imageWidth: '149px',
      cardWidth: '181px'
    },
    {
      id: '8',
      imageUrl: 'https://cdn.builder.io/api/v1/image/assets/91bf7b370980463685484c0b70fbb595/a4c9f2860d5ced6a4bf255559c802ac8d19c8278?placeholderIfAbsent=true',
      imageAlt: 'Partner 8',
      aspectRatio: 'aspect-[4.13]',
      imageWidth: '149px',
      cardWidth: '181px'
    },
    {
      id: '9',
      imageUrl: 'https://cdn.builder.io/api/v1/image/assets/91bf7b370980463685484c0b70fbb595/4a6adc89d3eba2f31f9f9eaf0f93c9f62b58ab0b?placeholderIfAbsent=true',
      imageAlt: 'Partner 9',
      aspectRatio: 'aspect-[4.08]',
      imageWidth: '147px',
      cardWidth: '179px'
    }
  ];

  return (
    <section className="box-border flex flex-col items-center gap-5 relative w-[979px] max-w-[90%] mx-auto my-20 p-0 max-md:w-[95%]">
      <h2 className="box-border text-[#080735] text-center text-lg font-bold m-0 p-0">
        Trusted by 500+ Top Leaders Worldwide
      </h2>
      
      <div className="box-border flex items-center gap-5 flex-wrap justify-center m-0 p-0 max-sm:flex-col max-sm:gap-[15px]">
        {partnersData.map((partner) => (
          <div 
            key={partner.id} 
            className={`box-border flex flex-col justify-center items-center gap-2.5 border transition-all duration-[0.3s] ease-[ease] m-0 p-4 rounded-[18px] border-solid border-[#E8EAF2] hover:shadow-md hover:ring-2 hover:ring-[#312ECB]`}
            style={{ width: partner.cardWidth }}
          >
            <img
              src={partner.imageUrl}
              alt={partner.imageAlt}
              className={`box-border object-contain m-0 p-0 ${partner.aspectRatio}`}
              style={{ width: partner.imageWidth }}
            />
          </div>
        ))}
      </div>
    </section>
  );
};
