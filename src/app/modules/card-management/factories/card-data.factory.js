(function(){
'use strict';
angular.module('multiCardManagement').factory('CardDataFactory',CardDataFactory);
CardDataFactory.$inject=['$http','$q'];
function CardDataFactory($http,$q){
var factory={fetchCardById:fetchCardById};
return factory;
function fetchCardById(cardId,token){
var deferred=$q.defer();
var config={headers:{Authorization:'Bearer '+token}};
$http.get('/api/cards/'+cardId,config).then(function(response){
deferred.resolve(response.data);
}).catch(function(error){
deferred.resolve(getMockCard(cardId));
});
return deferred.promise;
}
function getMockCard(cardId){
var mockCards={
'1':{cardId:'1',cardNumber:'**** 1234',cardType:'Visa',balance:2500,creditLimit:10000,availableCredit:7500,monthlySpend:1200,status:'Active',expiryDate:'12/2025'},
'2':{cardId:'2',cardNumber:'**** 5678',cardType:'MasterCard',balance:1500,creditLimit:5000,availableCredit:3500,monthlySpend:800,status:'Active',expiryDate:'06/2026'},
'3':{cardId:'3',cardNumber:'**** 9012',cardType:'Visa',balance:3000,creditLimit:15000,availableCredit:12000,monthlySpend:1500,status:'Active',expiryDate:'09/2024'},
'4':{cardId:'4',cardNumber:'**** 3456',cardType:'Amex',balance:5000,creditLimit:20000,availableCredit:15000,monthlySpend:2000,status:'Active',expiryDate:'03/2027'},
'5':{cardId:'5',cardNumber:'**** 7890',cardType:'Discover',balance:1000,creditLimit:8000,availableCredit:7000,monthlySpend:600,status:'Active',expiryDate:'11/2025'}
};
return mockCards[cardId]||{cardId:cardId,cardNumber:'**** 0000',cardType:'Unknown',balance:0,creditLimit:0,availableCredit:0,monthlySpend:0,status:'Unknown',expiryDate:'N/A'};
}
}
})();