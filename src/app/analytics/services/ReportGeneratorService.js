(function(){
'use strict';
angular.module('app.analytics')
.service('ReportGeneratorService',['CategoryService',function(CategoryService){
var vm=this;
vm.generateChartData=function(categoryBreakdown){
if(!categoryBreakdown||categoryBreakdown.length===0){
return{labels:[],datasets:[]};
}
var labels=categoryBreakdown.map(function(cat){return cat.category;});
var data=categoryBreakdown.map(function(cat){return cat.totalAmount;});
var colors=categoryBreakdown.map(function(cat){return CategoryService.getCategoryColor(cat.category);});
return{labels:labels,datasets:[{data:data,backgroundColor:colors}]};
};
}]);
})();