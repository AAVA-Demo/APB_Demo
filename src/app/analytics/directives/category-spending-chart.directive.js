(function(){
'use strict';
angular.module('analyticsModule')
.directive('categorySpendingChart',['AnalyticsService',function(AnalyticsService){
return{
restrict:'E',
scope:{categoryData:'=',onCategoryClick:'&'},
template:'<canvas id="categoryChart" width="400" height="400"></canvas>',
link:function(scope,element,attrs){
scope.$watch('categoryData',function(data){
if(data && data.length>0){
var labels=data.map(function(c){return c.category;});
var values=data.map(function(c){return c.totalSpend;});
var ctx=document.getElementById('categoryChart');
var chart=new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{data:values,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]
},
options:{
responsive:true,
onClick:function(evt,item){
if(item.length>0){
var idx=item[0]._index;
var category=labels[idx];
scope.$apply(function(){
scope.onCategoryClick({category:category});
});
}
}
}
});
}
});
}
};
}]);
})();