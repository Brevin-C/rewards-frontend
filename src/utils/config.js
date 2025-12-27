import dayjs from "dayjs";
import i18n from '@/lang';
export const initTime = (date, format) => {
    return dayjs(date).format(format)
}

export const f8 = (num) => {
  if (!num) return '0'
   if (num.length <= 8) return num;
   if (num.indexOf('.') == 7) return num.substring(0, 9) + '...'
   return num.substring(0, 8) + '...'
}

//封装个节流函数
export function debounce(func, delay = 500) {
    let timer;
    return function() {
      if (timer) {
        clearTimeout(timer);
      }
      timer = setTimeout(() => {
        func.apply(this, arguments);
        timer = null;
      }, delay);
    };
  }


  
export const formatGb = (gb) => { //这是后台返回GB为单位来计算的
  var kb = gb * 1024 * 1024;
  if (kb < 1024) return kb.toFixed(2) + " KB";
  if (kb >= 1024 && kb < 1024 * 1024) return (kb / 1024).toFixed(2) + " MB";
  if (kb >= 1024 * 1024 && kb < 1024 * 1024 * 1024)
      return (kb / 1024 / 1024).toFixed(2) + " GB";
  return (kb / 1024 / 1024 / 1024).toFixed(2) + " TB";
  // if (gb > 1024) return (gb/1024).toFixed(2) + 'TB';
  // if (gb/1024)
};


export const formatGb2 = (gb) => { //这是后台返回GB为单位来计算的
  var kb = gb * 1024 * 1024;
  if (kb < 1024 * 1024 * 1024)
      return (kb / 1024 / 1024).toFixed(2) + " Gb";
  return (kb / 1024 / 1024 / 1024).toFixed(2) + " Tb";
  // if (gb > 1024) return (gb/1024).toFixed(2) + 'TB';
  // if (gb/1024)
};
export const formatGb3 = (gb) => { //这是后台返回GB为单位来计算的
  var kb = gb * 1024 * 1024;
  if (kb < 1024) return kb.toFixed(2) + " Kb";
  if (kb >= 1024 && kb < 1024 * 1024) return (kb / 1024).toFixed(2) + " Mb";
  if (kb >= 1024 * 1024 && kb < 1024 * 1024 * 1024)
      return (kb / 1024 / 1024).toFixed(2) + " Gb";
  return (kb / 1024 / 1024 / 1024).toFixed(2) + " Tb";
  // if (gb > 1024) return (gb/1024).toFixed(2) + 'TB';
  // if (gb/1024)
};

export function convertByteSize(byteSize) {
  const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
  let index = 0;
  while (byteSize >= 1024 && index < units.length - 1) {
      byteSize /= 1024;
      index++;
  }
  return `${byteSize.toFixed(2)} ${units[index]}`;
}


// export const formatMinute = (s) => {  //秒的情况下
//   const day = parseInt(s / 60 / 60 / 24); //天
//   s = s % (60 * 60 * 24);
//   const h = parseInt(s / 60 / 60); //小时
//   s = s % (60 * 60);
//   const m = parseInt(s / 60); //分钟
//   s = s % 60;
//   if (day) {
//       return day + i18n.t('天') + h + i18n.t('时') + m + i18n.t('分') + s + i18n.t('秒')
//   } else if (!day && h) {
//       return h + i18n.t('时') + m + i18n.t('分') + s + i18n.t('秒')
//   } else if (!day && !h && m) {
//       return m + i18n.t('分') + s + i18n.t('秒')
//   } else {
//       return s + i18n.t('秒')
//   }
// }

export const formatMinute = (s) => {  //分的情况下
  const day = parseInt(s / 60 / 24); //天
  s = s % (60 * 24);
  const h = parseInt(s / 60); //小时
  s = s % (60 * 1);
  const m = parseInt(s / 1); //分钟
  s = s % 1;
  if (day) {
      return day + i18n.t('天') + h + i18n.t('时') + m + i18n.t('分')
  } else if (!day && h) {
      return h + i18n.t('时') + m + i18n.t('分')
  } else if (!day && !h && m) {
      return m + i18n.t('分')
  } else {
    return 0
      // return s + i18n.t('秒')
  }
}

export const formatHtime = (time) => {
  // console.log(time)
  var nameNum = parseInt(time);
  var result = nameNum == 23 ? 0 : nameNum + 1;
  result = result < 10 ? "0" + result : result;
  result = result + ":00";
  return result;
}


export function isMobileBrowser() {
  const userAgent = navigator.userAgent.toLowerCase();
  // 常见的手机浏览器标识判断
  const mobileKeywords = [
      'mobile',
      'android',
      'iphone',
      'ipad',
      'ipod',
      'blackberry',
      'windows phone',
      'iemobile',
      'opera mini',
      'webos'
  ];
  for (const keyword of mobileKeywords) {
      if (userAgent.indexOf(keyword)!== -1) {
          return true;
      }
  }
  return false;
}