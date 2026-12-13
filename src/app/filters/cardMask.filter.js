(function(){
'use strict';
angular.module('creditCardApp').filter('cardMask',[function(){
return function(cardNumber){
if(!cardNumber||cardNumber.length<4)return '****';
return cardNumber.replace(/.(?=.{4})/g,'*');
};
}]);
})();