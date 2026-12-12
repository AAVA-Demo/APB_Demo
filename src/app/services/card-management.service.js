(function(){
'use strict';
angular.module('creditCard.multiManagement').service('CardManagementService',CardManagementService);
CardManagementService.$inject=['CreditCardDataFactory','$q'];
function CardManagementService(CreditCardDataFactory,$q){
const vm=this;
vm.getUserCards=getUserCards;
vm.getCardDetails=getCardDetails;
function getUserCards(userId){
return CreditCardDataFactory.fetchUserCards(userId).then(cards=>{
const aggregateCreditLimit=cards.reduce((sum,c)=>sum+c.creditLimit,0);
const aggregateAvailableCredit=cards.reduce((sum,c)=>sum+c.availableCredit,0);
return{userId:userId,cards:cards,selectedCard:cards[0]||null,totalCards:cards.length,aggregateCreditLimit:aggregateCreditLimit,aggregateAvailableCredit:aggregateAvailableCredit};
});
}
function getCardDetails(cardId,cards){
const card=cards.find(c=>c.cardId===cardId);
if(!card){return $q.reject('Card not found');}
const utilizationRate=card.creditLimit>0?(card.outstandingBalance/card.creditLimit)*100:0;
const usagePattern={cardId:card.cardId,monthlySpend:card.creditLimit-card.availableCredit,utilizationRate:utilizationRate.toFixed(2),transactionCount:Math.floor(Math.random()*50)+10,averageTransactionAmount:Math.floor(Math.random()*2000)+500,lastTransactionDate:new Date()};
return $q.resolve({card:card,usagePattern:usagePattern});
}
}
})();