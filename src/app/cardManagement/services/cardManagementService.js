(function(){
'use strict';
angular.module('cardManagementModule').factory('cardManagementService',['creditCardDataService','userProfileService','$q',function(creditCardDataService,userProfileService,$q){
var activeCardId=null;
function fetchUserCards(){
return userProfileService.getUserProfile().then(function(profile){
return creditCardDataService.getCardsByUserId(profile.userId);}).then(function(cards){
if(cards&&cards.length>0&&!activeCardId){activeCardId=cards[0].cardId;}
return cards.map(function(card){
card.isActive=(card.cardId===activeCardId);
return card;});}).catch(function(error){
return $q.reject(error);});}
function setActiveCard(cardId){
activeCardId=cardId;}
function getActiveCardId(){
return activeCardId;}
return{fetchUserCards:fetchUserCards,setActiveCard:setActiveCard,getActiveCardId:getActiveCardId};
}]);
})();