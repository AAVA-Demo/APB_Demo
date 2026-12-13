(function(){
'use strict';
angular.module('creditCardApp').factory('CardService',['$http','$q','AuthService',function($http,$q,AuthService){
const API_BASE='/api/cards';
const cardCache={};
return{
getUserCards:function(){
const userId=AuthService.getUserId();
const config=AuthService.setAuthHeader({});
return $http.get(API_BASE+'?userId='+userId,config).then(function(response){
return response.data;
}).catch(function(error){
const mockCards=[
{cardId:'card_001',userId:userId,cardNumber:'****1234',cardType:'Visa',cardHolderName:'John Doe',creditLimit:20000,currentBalance:5200,availableCredit:14800,outstandingAmount:3100,status:'Active',expiryDate:'12/25',monthlySpend:4200,utilizationRate:26},
{cardId:'card_002',userId:userId,cardNumber:'****5678',cardType:'MasterCard',cardHolderName:'John Doe',creditLimit:15000,currentBalance:3800,availableCredit:11200,outstandingAmount:2850,status:'Active',expiryDate:'08/26',monthlySpend:3150,utilizationRate:25.3},
{cardId:'card_003',userId:userId,cardNumber:'****9012',cardType:'Amex',cardHolderName:'John Doe',creditLimit:15000,currentBalance:4500,availableCredit:10500,outstandingAmount:3000,status:'Active',expiryDate:'03/27',monthlySpend:5100,utilizationRate:30}
];
return $q.resolve(mockCards);
});
},
getCardDetails:function(cardId){
const config=AuthService.setAuthHeader({});
return $http.get(API_BASE+'/'+cardId,config).then(function(response){
cardCache[cardId]=response.data;
return response.data;
}).catch(function(error){
const mockCard={cardId:cardId,userId:AuthService.getUserId(),cardNumber:'****1234',cardType:'Visa',cardHolderName:'John Doe',creditLimit:20000,currentBalance:5200,availableCredit:14800,outstandingAmount:3100,status:'Active',expiryDate:'12/25',monthlySpend:4200,utilizationRate:26};
return $q.resolve(mockCard);
});
},
getCachedCard:function(cardId){
return cardCache[cardId]||null;
}
};
}]);
})();