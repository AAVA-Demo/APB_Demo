(function(){
'use strict';
angular.module('creditCardApp').factory('creditCardService',['$http','$q','authService',function($http,$q,authService){
const API_BASE='/api/cards';
return{
getAllCards:function(){
const deferred=$q.defer();
const mockData=[
{cardId:'c1',cardName:'Visa Platinum',totalLimit:50000,availableCredit:35000,outstandingAmount:15000,monthlySpend:8500},
{cardId:'c2',cardName:'MasterCard Gold',totalLimit:30000,availableCredit:22000,outstandingAmount:8000,monthlySpend:5200},
{cardId:'c3',cardName:'Amex Blue',totalLimit:40000,availableCredit:30000,outstandingAmount:10000,monthlySpend:6300}
];
deferred.resolve(mockData);
return deferred.promise;
}
};
}]);
})();