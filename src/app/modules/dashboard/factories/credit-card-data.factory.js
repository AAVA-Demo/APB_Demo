(function(){
'use strict';
angular.module('creditCardDashboard').factory('CreditCardDataFactory',CreditCardDataFactory);
CreditCardDataFactory.$inject=['$http','$q','AuthFactory'];
function CreditCardDataFactory($http,$q,AuthFactory){
var factory={fetchAllCards:fetchAllCards};
return factory;
function fetchAllCards(){
var deferred=$q.defer();
var token=AuthFactory.getAuthToken();
var config={headers:{Authorization:'Bearer '+token}};
$http.get('/api/cards',config).then(function(response){
deferred.resolve(response.data.cards||[]);
}).catch(function(error){
deferred.resolve(getMockCards());
});
return deferred.promise;
}
function getMockCards(){
return[
{cardId:'1',cardNumber:'**** 1234',balance:2500,creditLimit:10000,availableCredit:7500},
{cardId:'2',cardNumber:'**** 5678',balance:1500,creditLimit:5000,availableCredit:3500},
{cardId:'3',cardNumber:'**** 9012',balance:3000,creditLimit:15000,availableCredit:12000}
];
}
}
})();