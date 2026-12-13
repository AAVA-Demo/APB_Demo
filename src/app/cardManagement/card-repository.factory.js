(function(){
'use strict';
angular.module('cardManagement').factory('CardRepositoryFactory',['$q',function($q){
const mockCards=[
{cardId:'card_001',userId:'user_123',cardNumber:'****1234',cardHolderName:'John Doe',expiryDate:'12/25',cardType:'Visa',creditLimit:50000,currentBalance:15000,availableCredit:35000,isActive:true},
{cardId:'card_002',userId:'user_123',cardNumber:'****5678',cardHolderName:'John Doe',expiryDate:'06/26',cardType:'MasterCard',creditLimit:30000,currentBalance:8000,availableCredit:22000,isActive:true},
{cardId:'card_003',userId:'user_123',cardNumber:'****9012',cardHolderName:'John Doe',expiryDate:'09/27',cardType:'Amex',creditLimit:70000,currentBalance:25000,availableCredit:45000,isActive:true}
];
function fetchCardsByIds(cardIds){
const cards=mockCards.filter(card=>cardIds.indexOf(card.cardId)!==-1);
return $q.resolve(cards);
}
return{fetchCardsByIds:fetchCardsByIds};
}]);
})();