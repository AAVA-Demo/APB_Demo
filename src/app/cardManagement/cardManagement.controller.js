(function(){
'use strict';
angular.module('cardManagement.module').controller('CardManagementController',['CardDataFactory','AuthService',function(CardDataFactory,AuthService){
const vm=this;
vm.cardList=[];
vm.selectedCard=null;
vm.isLoading=true;
vm.errorMessage=null;
vm.selectCard=function(card){
vm.selectedCard=card;
};
function init(){
vm.isLoading=true;
AuthService.validateSession().then(function(){
CardDataFactory.getCards().then(function(cards){
vm.cardList=cards;
if(cards&&cards.length>0){
vm.selectedCard=cards[0];
}
vm.isLoading=false;
},function(error){
vm.errorMessage='Failed to load cards';
vm.isLoading=false;
});
},function(error){
vm.errorMessage='Session validation failed';
vm.isLoading=false;
});
}
init();
}]);
})();