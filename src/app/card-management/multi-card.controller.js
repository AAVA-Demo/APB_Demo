(function(){
'use strict';
angular.module('creditCardApp').controller('MultiCardController',['CreditCardDataService','AuthService','TransactionService',function(CreditCardDataService,AuthService,TransactionService){
const vm=this;
vm.cards=[];
vm.selectedCards=[];
vm.loading=true;
vm.init=function(){
AuthService.validateSession().then(()=>{
const userId='user123';
CreditCardDataService.getAllCards(userId).then(cards=>{
vm.cards=cards;
vm.loading=false;
}).catch(err=>{console.error('Error:',err);vm.loading=false;});
});
};
vm.toggleCardSelection=function(card){
const idx=vm.selectedCards.findIndex(c=>c.cardId===card.cardId);
if(idx>-1){
vm.selectedCards.splice(idx,1);
}else{
vm.selectedCards.push(card);
}
};
vm.isSelected=function(card){
return vm.selectedCards.some(c=>c.cardId===card.cardId);
};
vm.init();
}]);
})();