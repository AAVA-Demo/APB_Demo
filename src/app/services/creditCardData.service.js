(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['$http','$q',function($http,$q){
var vm=this;
vm.fetchCardData=function(){
var deferred=$q.defer();
$http.get('/api/cards/summary').then(function(response){
deferred.resolve(response.data);
},function(error){
var mockData={totalCreditLimit:50000,totalAvailableCredit:35000,cardCount:3,cards:[{cardId:'C001',cardNumber:'****1234',balance:5000,creditLimit:15000,availableCredit:10000},{cardId:'C002',cardNumber:'****5678',balance:8000,creditLimit:20000,availableCredit:12000},{cardId:'C003',cardNumber:'****9012',balance:2000,creditLimit:15000,availableCredit:13000}]};
deferred.resolve(mockData);
});
return deferred.promise;
};
}]);
})();