(function(){
'use strict';
angular.module('app.cards')
.service('CardUtilizationService',[function(){
var self=this;
self.calculateUtilization=function(card){
if(!card||!card.creditLimit||card.creditLimit===0){
return 0;
}
return Math.round((card.outstandingAmount/card.creditLimit)*100*100)/100;
};
}]);
})();