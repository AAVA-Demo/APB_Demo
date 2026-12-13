(function(){
'use strict';
angular.module('creditCardApp').service('CardDataService',CardDataService);
CardDataService.$inject=['$http','$q','AuthFactory'];
function CardDataService($http,$q,AuthFactory){
var apiBase='/api/cards';
this.getAllCardBalances=function(){
var config=AuthFactory.injectAuthHeader({});
return $http.get(apiBase+'/balances',config).then(function(response){
return response.data.balances||mockCardBalances();
}).catch(function(error){
console.error('CardDataService.getAllCardBalances error:',error);
return mockCardBalances();});
};
function mockCardBalances(){
return[{cardId:'C001',creditLimit:50000,currentBalance:12000,availableCredit:38000},{cardId:'C002',creditLimit:30000,currentBalance:8000,availableCredit:22000},{cardId:'C003',creditLimit:100000,currentBalance:45000,availableCredit:55000}];
}
}
})();