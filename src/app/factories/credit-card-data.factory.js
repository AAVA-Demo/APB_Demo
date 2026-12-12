(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['ApiGatewayService','$q',function(ApiGatewayService,$q){
return{
getAllCards:function(){
return ApiGatewayService.get('/cards');
},
getCardById:function(cardId){
return ApiGatewayService.get('/cards/'+cardId);
}
};
}]);
})();