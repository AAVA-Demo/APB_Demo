(function(){
'use strict';
angular.module('creditCardApp')
.filter('cardMask',['DataMaskingService',function(DataMaskingService){
return function(cardNumber){
return DataMaskingService.maskCardNumber(cardNumber);
};
}]);
})();