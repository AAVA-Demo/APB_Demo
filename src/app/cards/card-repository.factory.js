(function(){
'use strict';
angular.module('cardManagementModule').factory('CardRepositoryFactory',['$http','$q','AuthService','CreditCardDataFactory',function($http,$q,AuthService,CreditCardDataFactory){
const factory={};
factory.getCardsByUser=function(userId){
return CreditCardDataFactory.getAllCards();
};
factory.getCardDetails=function(cardId){
return CreditCardDataFactory.getCardDetails(cardId);
};
return factory;
}]);
})();