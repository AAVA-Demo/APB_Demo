(function() {
'use strict';
angular.module('ccManagementModule').filter('cardStatusFilter', function() {
return function(cards, status) {
if (!status || status === '') {
return cards;
}
return cards.filter(function(card) {
return card.status === status;
});
};
});
})();