(function(){
'use strict';
angular.module('creditCard.dashboard').service('DashboardApiService',['CreditCardService',function(CreditCardService){
var self=this;
self.getCardData=function(userId){
return CreditCardService.getCardData(userId);
};
}]);
})();