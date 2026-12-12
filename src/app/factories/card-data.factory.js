(function(){
'use strict';
angular.module('creditCardApp').factory('CardDataFactory',['ApiGatewayService','$q',function(ApiGatewayService,$q){
return{
fetchCards:function(){
var deferred=$q.defer();
ApiGatewayService.get('/users/current/cards').then(function(data){
var mockCards=[
{cardId:'c1',userId:'user123',cardNumber:'4532123456789012',cardHolderName:'John Doe',expiryDate:'12/25',creditLimit:5000,currentBalance:1200,availableCredit:3800,issuerName:'Chase',cardType:'Visa',cardBrand:'Sapphire',status:'Active',outstandingAmount:1200},
{cardId:'c2',userId:'user123',cardNumber:'5425233430109903',cardHolderName:'John Doe',expiryDate:'08/26',creditLimit:10000,currentBalance:2500,availableCredit:7500,issuerName:'Citi',cardType:'MasterCard',cardBrand:'Platinum',status:'Active',outstandingAmount:2500},
{cardId:'c3',userId:'user123',cardNumber:'378282246310005',cardHolderName:'John Doe',expiryDate:'03/27',creditLimit:15000,currentBalance:5000,availableCredit:10000,issuerName:'Amex',cardType:'Amex',cardBrand:'Gold',status:'Active',outstandingAmount:5000},
{cardId:'c4',userId:'user123',cardNumber:'6011111111111117',cardHolderName:'John Doe',expiryDate:'06/25',creditLimit:8000,currentBalance:800,availableCredit:7200,issuerName:'Discover',cardType:'Discover',cardBrand:'It',status:'Active',outstandingAmount:800},
{cardId:'c5',userId:'user123',cardNumber:'4111111111111111',cardHolderName:'John Doe',expiryDate:'09/26',creditLimit:12000,currentBalance:3000,availableCredit:9000,issuerName:'Bank of America',cardType:'Visa',cardBrand:'Cash Rewards',status:'Active',outstandingAmount:3000}
];
deferred.resolve(mockCards);
},function(error){
var mockCards=[
{cardId:'c1',userId:'user123',cardNumber:'4532123456789012',cardHolderName:'John Doe',expiryDate:'12/25',creditLimit:5000,currentBalance:1200,availableCredit:3800,issuerName:'Chase',cardType:'Visa',cardBrand:'Sapphire',status:'Active',outstandingAmount:1200},
{cardId:'c2',userId:'user123',cardNumber:'5425233430109903',cardHolderName:'John Doe',expiryDate:'08/26',creditLimit:10000,currentBalance:2500,availableCredit:7500,issuerName:'Citi',cardType:'MasterCard',cardBrand:'Platinum',status:'Active',outstandingAmount:2500},
{cardId:'c3',userId:'user123',cardNumber:'378282246310005',cardHolderName:'John Doe',expiryDate:'03/27',creditLimit:15000,currentBalance:5000,availableCredit:10000,issuerName:'Amex',cardType:'Amex',cardBrand:'Gold',status:'Active',outstandingAmount:5000},
{cardId:'c4',userId:'user123',cardNumber:'6011111111111117',cardHolderName:'John Doe',expiryDate:'06/25',creditLimit:8000,currentBalance:800,availableCredit:7200,issuerName:'Discover',cardType:'Discover',cardBrand:'It',status:'Active',outstandingAmount:800},
{cardId:'c5',userId:'user123',cardNumber:'4111111111111111',cardHolderName:'John Doe',expiryDate:'09/26',creditLimit:12000,currentBalance:3000,availableCredit:9000,issuerName:'Bank of America',cardType:'Visa',cardBrand:'Cash Rewards',status:'Active',outstandingAmount:3000}
];
deferred.resolve(mockCards);
});
return deferred.promise;
}
};
}]);
})();