(function(){
'use strict';
angular.module('analyticsModule').service('CategoryEngineService',function(){
var self=this;
self.categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
self.getCategories=function(){return self.categories;};
self.getCategoryColor=function(category){
var colors={'Food & Dining':'#FF6384',Fuel:'#36A2EB',Shopping:'#FFCE56',Travel:'#4BC0C0',Entertainment:'#9966FF',Utilities:'#FF9F40',Healthcare:'#FF6384',Education:'#C9CBCF',Miscellaneous:'#4D5360'};
return colors[category]||'#95a5a6';
};
});
})();