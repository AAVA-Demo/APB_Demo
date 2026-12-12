(function(){
'use strict';
angular.module('creditCard.multiCard').service('CardManagementService',['$http','$q','API_ENDPOINTS',function($http,$q,API_ENDPOINTS){
this.getAllCards=function(){
return $http.get(API_ENDPOINTS.CARDS).then(function(response){
var portfolio={userId:response.data.userId,cards:response.data.cards||[],totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0};
portfolio.cards.forEach(function(card){
portfolio.totalCreditLimit+=card.creditLimit||0;
portfolio.totalAvailableCredit+=card.availableCredit||0;
portfolio.totalOutstanding+=card.outstandingAmount||0;
});
return portfolio;
}).catch(function(error){
return $q.reject(error);
});
};
}]);
})();