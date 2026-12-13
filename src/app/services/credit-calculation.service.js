(function(){
'use strict';
angular.module('creditCardApp').service('CreditCalculationService',[function(){
this.calculateAvailableCredit=function(card){
if(!card||!card.creditLimit){return 0;}
var balance=card.currentBalance||0;
return Math.max(0,card.creditLimit-balance);
};
}]);
})();