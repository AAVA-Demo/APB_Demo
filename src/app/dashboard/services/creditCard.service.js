(function(){
'use strict';
angular.module('creditCardDashboard').service('CreditCardService',['$http','ApiGatewayService',function($http,ApiGatewayService){
this.getAllCards=function(){
return ApiGatewayService.get('/cards');
};
this.getCardById=function(cardId){
return ApiGatewayService.get('/cards/'+cardId);
};
}]);
})();