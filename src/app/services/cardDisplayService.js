(function(){
'use strict';
angular.module('creditCardApp').service('CardDisplayService',[function(){
var self=this;
self.formatCards=function(cards){
return cards.map(function(card){
card.maskedNumber=card.cardNumber;
card.utilizationRate=((card.outstandingAmount/card.creditLimit)*100).toFixed(2);
return card;
});
};
}]);
})();