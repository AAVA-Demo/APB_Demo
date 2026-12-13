(function(){
'use strict';
angular.module('creditCardApp').controller('CardManagerController',['CreditCardDataService','TransactionService','UserProfileService','$scope',function(CreditCardDataService,TransactionService,UserProfileService,$scope){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.selectedCards=[];
var userId='user123';
function loadCards(){
vm.loading=true;
vm.error=null;
UserProfileService.getProfile(userId).then(function(profile){
var linkedCards=profile.linkedCards;
return CreditCardDataService.getCardsByIds(linkedCards).then(function(cards){
var promises=cards.map(function(card){
return TransactionService.getCardSpend(card.cardId).then(function(spendData){
card.monthlySpend=spendData.monthlySpend;
card.utilizationRate=card.creditLimit>0?((card.currentBalance/card.creditLimit)*100).toFixed(2):0;
return card;
});
});
return Promise.all(promises);
});
}).then(function(enrichedCards){
vm.cards=enrichedCards;
vm.loading=false;
},function(error){
vm.error='Failed to load card details';
vm.loading=false;
});
}
vm.toggleCardSelection=function(card){
var idx=vm.selectedCards.indexOf(card.cardId);
if(idx>-1){vm.selectedCards.splice(idx,1);}else{vm.selectedCards.push(card.cardId);}
};
vm.isSelected=function(card){
return vm.selectedCards.indexOf(card.cardId)>-1;
};
loadCards();
}]);
})();