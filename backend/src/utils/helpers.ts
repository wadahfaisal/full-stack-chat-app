// export const sortedChatId = (id1: string, id2: string) => {
//   const sortedIds = [id1, id2].sort();

import { FileTypeValidator, MaxFileSizeValidator } from '@nestjs/common';

//   return `${sortedIds[0]}--${sortedIds[1]}`;
// };
export const sortedChatId = (chatId: string) => {
  const [id1, id2] = chatId.split('--');

  const sortedIds = [id1, id2].sort();

  return `${sortedIds[0]}--${sortedIds[1]}`;
};

export const toPusherKey = (key: string) => {
  return key.replace(/:/g, '__');
};

const oneMb = 1048576;

export const imageFileValidators = {
  fileIsRequired: true,
  validators: [
    new MaxFileSizeValidator({
      maxSize: oneMb,
      message: 'Image size should be less than 10 mb',
    }),
    new FileTypeValidator({
      fileType: /^image\/.+$/,
    }),
  ],
};
