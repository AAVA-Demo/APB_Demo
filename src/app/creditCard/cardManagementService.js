(function(){
'use strict';
angular.module('creditCardApp').service('CardManagementService',[function(){
this.processCards=function(cards,sortBy){
return _.orderBy(cards,[sortBy]);
};
this.filterCards=function(cards,criteria){
if(!criteria)return cards;
var lower=criteria.toLowerCase();
return cards.filter(function(c){
return(c.cardType&&c.cardType.toLowerCase().indexOf(lower)>-1)||(c.cardHolderName&&c.cardHolderName.toLowerCase().indexOf(lower)>-1)||(c.issuer&&c.issuer.toLowerCase().indexOf(lower)>-1);
});
};
}]);
})();