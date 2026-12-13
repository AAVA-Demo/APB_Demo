(function(){
'use strict';
angular.module('creditCard.analytics').directive('spendingChart',[function(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="spendingChart" width="400" height="200"></canvas>',
link:function(scope,element){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.categories){
var labels=newData.categories.map(function(c){return c.categoryName;});
var amounts=newData.categories.map(function(c){return c.amount;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{data:amounts,backgroundColor:colors}]
},
options:{
responsive:true,
legend:{position:'bottom'},
onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
var category=labels[index];
scope.$parent.vm.filterByCategory(category);
scope.$apply();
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