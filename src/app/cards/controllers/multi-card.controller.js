(function(){
'use strict';
angular.module('multiCardModule').controller('MultiCardController',['$scope','CardDataService',function($scope,CardDataService){
var vm=this;
vm.multiCardState={allCards:[],selectedCard:null,isLoading:true,errorMessage:null};
vm.selectCard=function(cardId){
var startTime=Date.now();
var card=vm.multiCardState.allCards.find(function(c){return c.cardId===cardId;});
if(card){
vm.multiCardState.selectedCard=card;
var elapsed=Date.now()-startTime;
if(elapsed>500){console.warn('Card selection took '+elapsed+'ms');}
}
};
vm.getStatusClass=function(status){
if(!status)return 'status-inactive';
var s=status.toLowerCase();
if(s==='active')return 'status-active';
if(s==='blocked')return 'status-blocked';
return 'status-inactive';
};
CardDataService.loadAllCards().then(function(cards){
vm.multiCardState.allCards=cards;
if(cards.length>0){vm.multiCardState.selectedCard=cards[0];}
vm.multiCardState.isLoading=false;
},function(error){
vm.multiCardState.errorMessage='Failed to load cards';
vm.multiCardState.isLoading=false;
});
}]);
})();