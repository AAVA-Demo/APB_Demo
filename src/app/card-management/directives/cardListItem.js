(function() {
'use strict';
angular.module('ccManagementModule').directive('cardListItem', function() {
return {
restrict: 'E',
scope: {
card: '=',
spendAnalysis: '=',
onSelect: '&'
},
templateUrl: 'src/app/card-management/views/card-list-item.html',
link: function(scope) {
scope.handleClick = function() {
if (scope.onSelect) {
scope.onSelect({cardId: scope.card.cardId});
}
};
}
};
});
})();