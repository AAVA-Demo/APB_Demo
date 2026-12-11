(function() {
'use strict';
angular.module('cardManagementModule').factory('CardComparatorFactory', [function() {
return {
sortCards: function(cards, field) {
if (!cards || cards.length === 0) {
return cards;
}
const sorted = [...cards];
sorted.sort((a, b) => {
if (typeof a[field] === 'number') {
return b[field] - a[field];
} else {
return (a[field] || '').localeCompare(b[field] || '');
}
});
return sorted;
}
};
}]);
})();