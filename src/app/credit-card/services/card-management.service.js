(function(){
'use strict';
angular.module('creditCardModule').service('CardManagementService',['$q','$rootScope','CreditCardDataFactory','AuthService',function($q,$rootScope,CreditCardDataFactory,AuthService){
let selectedCardId=null;
this.getAllCards=function(){
if(!AuthService.isAuthenticated()){
return $q.reject('User not authenticated');
}
return CreditCardDataFactory.fetchCards().then(function(cards){
return{
userId:AuthService.getUserData().userId,
cards:cards,
selectedCardId:selectedCardId,
totalCards:cards.length
};
});
};
this.setSelectedCard=function(cardId){
selectedCardId=cardId;
$rootScope.$broadcast('cardSelected',{cardId:cardId});
};
this.getSelectedCard=function(){
return selectedCardId;
};
}]);
})();