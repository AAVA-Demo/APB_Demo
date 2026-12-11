(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataService',['$http','$q',function($http,$q){
var service={getCardSummaries:getCardSummaries};
return service;
function getCardSummaries(userId){
var deferred=$q.defer();
$http.get('/api/cards/summary?userId='+userId).then(function(response){
deferred.resolve(response.data);
},function(error){
if(error.status===-1){
var mockData=[{cardId:'card1',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,currentMonthSpend:8500},{cardId:'card2',creditLimit:30000,availableCredit:22000,outstandingAmount:8000,currentMonthSpend:4200},{cardId:'card3',creditLimit:75000,availableCredit:60000,outstandingAmount:15000,currentMonthSpend:6300}];
deferred.resolve(mockData);
}
else{deferred.reject(error);}
});
return deferred.promise;
}
}]);
})();