(function(){
'use strict';
angular.module('creditCardModule').factory('ApiGatewayFactory',['$http','AuthService',function($http,AuthService){
var factory={};
factory.getCards=function(){
var config=AuthService.setAuthHeader({});
return $http.get('/api/cards',config).then(function(response){
return response.data;
}).catch(function(){
return[
{cardId:'1',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',bankName:'HDFC Bank',cardType:'Visa',creditLimit:50000,outstandingAmount:15000,monthlySpend:12000,lastUpdated:new Date()},
{cardId:'2',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',bankName:'ICICI Bank',cardType:'MasterCard',creditLimit:30000,outstandingAmount:8000,monthlySpend:7500,lastUpdated:new Date()},
{cardId:'3',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',bankName:'SBI',cardType:'Visa',creditLimit:40000,outstandingAmount:20000,monthlySpend:15000,lastUpdated:new Date()}
];
});
};
return factory;
}]);
})();