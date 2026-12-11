(function(){
'use strict';
angular.module('creditCardApp').service('CardDataService',['$http','$q','AuthService',function($http,$q,AuthService){
var vm=this;
vm.fetchAllCards=function(token){
var deferred=$q.defer();
var config={headers:{'Authorization':'Bearer '+token}};
$http.get('/api/cards',config).then(function(response){
deferred.resolve(response.data);
},function(error){
var mockCards=[{cardId:'C001',cardNumber:'****1234',cardType:'Visa',balance:5000,creditLimit:15000,availableCredit:10000,utilizationRate:33.33,status:'Active'},{cardId:'C002',cardNumber:'****5678',cardType:'MasterCard',balance:8000,creditLimit:20000,availableCredit:12000,utilizationRate:40.00,status:'Active'},{cardId:'C003',cardNumber:'****9012',cardType:'Amex',balance:2000,creditLimit:15000,availableCredit:13000,utilizationRate:13.33,status:'Active'}];
deferred.resolve(mockCards);
});
return deferred.promise;
};
vm.fetchCardSpending=function(cardId){
var deferred=$q.defer();
$http.get('/api/cards/'+cardId+'/spending').then(function(response){
deferred.resolve(response.data);
},function(error){
var mockSpending={cardId:cardId,monthlySpend:1500,categoryBreakdown:[{category:'Food & Dining',amount:450},{category:'Fuel',amount:200},{category:'Shopping',amount:600},{category:'Travel',amount:250}]};
deferred.resolve(mockSpending);
});
return deferred.promise;
};
}]);
})();