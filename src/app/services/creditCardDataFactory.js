(function(){
'use strict';
angular.module('creditCardApp')
.factory('creditCardDataFactory',['$http','$q',function($http,$q){
var API_BASE='/api/creditcards';
var cache=null;
return{
fetchAllCards:function(){
if(cache){
return $q.resolve(cache);
}
return $http.get(API_BASE).then(function(response){
var cards=response.data.cards||[
{cardId:'1',cardName:'Visa Platinum',cardLastFour:'1234',cardType:'Visa',totalCreditLimit:50000,availableCredit:30000,outstandingAmount:20000,monthlySpend:5000,currency:'USD'},
{cardId:'2',cardName:'MasterCard Gold',cardLastFour:'5678',cardType:'MasterCard',totalCreditLimit:30000,availableCredit:15000,outstandingAmount:15000,monthlySpend:3000,currency:'USD'}
];
cache=cards;
return cards;
},function(error){
return $q.reject(error);
});
},
clearCache:function(){
cache=null;
}
};
}]);
})();