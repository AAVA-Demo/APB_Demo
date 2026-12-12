(function(){
'use strict';
angular.module('creditCardApp').service('CardManagementService',['CreditCardDataFactory','AuthFactory','$q',function(CreditCardDataFactory,AuthFactory,$q){
var self=this;
var selectedCardId=null;
self.getUserCards=function(){
var userId=AuthFactory.getUserId();
return CreditCardDataFactory.getCardsByUserId(userId);
};
self.selectCard=function(cardId){
selectedCardId=cardId;
};
self.getSelectedCardId=function(){
return selectedCardId;
};
}]);
})();