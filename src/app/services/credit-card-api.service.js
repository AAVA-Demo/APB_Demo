(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardAPIService',['$http','$q','AuthService',function($http,$q,AuthService){
const self=this;
const API_BASE='/api/creditcards';
self.fetchAllCards=function(){
const deferred=$q.defer();
const headers={Authorization:'Bearer '+AuthService.getToken()};
setTimeout(()=>{
const mockData=[
{cardId:'CC001',cardLimit:50000,availableCredit:35000,outstandingBalance:15000,currentMonthSpend:8500},
{cardId:'CC002',cardLimit:30000,availableCredit:22000,outstandingBalance:8000,currentMonthSpend:4200},
{cardId:'CC003',cardLimit:75000,availableCredit:60000,outstandingBalance:15000,currentMonthSpend:12000}
];
deferred.resolve({data:mockData});
},300);
return deferred.promise;
};
}]);
})();